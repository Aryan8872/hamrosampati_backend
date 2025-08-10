import { Op } from "sequelize";
import modelPromise from "../models/index.js";
import { cacheValidator } from "../utils/cache/cacheGetter.js";
import { CacheKeys } from "../utils/cache/cacheKeysTypes.js";
import { clearCache } from "../utils/cache/cacheRemover.js";
import { cacheSetter } from "../utils/cache/cacheSetter.js";
import { TOUR_STATUS_TYPES } from "../utils/tourRequestTypes.js";

export const createPropertyService = async (propertyData, files) => {
  const models = await modelPromise;
  const imagePaths = (files || []).map(file => `/uploads/${file.filename}`);
  const newProperty = await models.Properties.create({
    ...propertyData,
    images: imagePaths,
    description: propertyData.description,
    amneties: propertyData.amneties,
  });
  await clearCache(CacheKeys.ALL_PROPERTIES)
  await clearCache(CacheKeys.RECENT_PROPERTIES);

  return newProperty;
};

export const getAllPropertyService = async (req) => {
  const models = await modelPromise;
  const cachestatus = await cacheValidator(CacheKeys.ALL_PROPERTIES);
  if (cachestatus.status) {
    return cachestatus.cache;
  }
  const allProperties = await models.Properties.findAll({ where: { isDeleted: false } });
  cacheSetter(CacheKeys.ALL_PROPERTIES, allProperties);
  return allProperties;
};

export const getPropertyByIdService = async (id, req) => {
  const models = await modelPromise;
  const cachestatus = await cacheValidator(CacheKeys.PROPERTY_BY_ID(id));
  if (cachestatus.status) {
    return cachestatus.cache;
  }
  const property = await models.Properties.findByPk(id, {
    attributes: { exclude: ['isFeatured', 'isDeleted', 'updatedAt'] }
  });
  await cacheSetter(CacheKeys.PROPERTY_BY_ID(id), property);
  return property;
};

export const getPropertyByTypeService = async (type) => {
  const models = await modelPromise;
  const properties = await models.Properties.findAll({ where: { propertyType: type } });
  return properties;
};

export const deletePropertyByIdService = async (id, req) => {
  const models = await modelPromise;
  const deletedProperty = await models.Properties.update(
    { isDeleted: true },
    { where: { propertyId: id } }
  );
  await clearCache(CacheKeys.PROPERTY_BY_ID(id))
  await clearCache(CacheKeys.ALL_PROPERTIES)
  await clearCache(CacheKeys.RECENT_PROPERTIES);

  return deletedProperty;
};

export const getRecentPropertiesService = async (limit = 8) => {
  const models = await modelPromise;

  const cached = await cacheValidator(CacheKeys.RECENT_PROPERTIES);
  if (cached.status) return cached.cache;

  const recent = await models.Properties.findAll({
    where: { isDeleted: false },
    attributes: [
      "propertyId",
      "propertyName",
      "propertyPrice",
      "bathrooms",
      "bedrooms",
      "address",
      "areaTotal",
      "propertyType",
      "images",
      "createdAt"
    ],
    order: [["createdAt", "DESC"]],
    limit
  });

  await cacheSetter(CacheKeys.RECENT_PROPERTIES, recent);
  return recent;
};

export const updatePropertyByIdService = async (id, updateData, files, deletedImages, req) => {
  const models = await modelPromise;
  let propertyById;
  console.log('update data', updateData)
  updateData.updatedAt = new Date();
  const cachestatus = await cacheValidator(CacheKeys.PROPERTY_BY_ID(id));
  if (cachestatus.status) {
    propertyById = cachestatus.cache;
  } else {
    propertyById = await models.Properties.findByPk(id);
    if (!propertyById) {
      throw new Error("Property not found");
    }
  }

  const currentImages = propertyById.images || [];
  let updatedImages = [...currentImages];

  if (deletedImages?.length > 0) {
    updatedImages = updatedImages.filter(img => !deletedImages.includes(img));
  }

  if (files?.length > 0) {
    const newImagePaths = files.map(file => `/uploads/${file.filename}`);
    updatedImages = [...updatedImages, ...newImagePaths];
  }

  const updatedData = { ...updateData, images: updatedImages };
  const [affectedRows] = await models.Properties.update(updatedData, {
    where: { propertyId: id },
  });

  if (affectedRows === 0) {
    throw new Error("Update failed or no changes made");
  }

  const updatedProperty = await models.Properties.findByPk(id, {
    attributes: { exclude: ['isFeatured', 'isDeleted', 'updatedAt'] }

  });
  await cacheSetter(CacheKeys.PROPERTY_BY_ID(id), updatedProperty);
  await clearCache(CacheKeys.ALL_PROPERTIES);
  await clearCache(CacheKeys.FEATURED_PROPERTIES);
  await clearCache(CacheKeys.RECENT_PROPERTIES);
  return updatedProperty;
};

export const getFeaturedPropertiesService = async (req, res) => {
  const models = await modelPromise
  const cachestatus = await cacheValidator(CacheKeys.FEATURED_PROPERTIES);
  if (cachestatus.status) {
    return cachestatus.cache;
  }
  const featuredProperties = await models.Properties.findAll({ where: { isDeleted: false, isFeatured: true } });
  cacheSetter(CacheKeys.FEATURED_PROPERTIES, featuredProperties);
  return featuredProperties;
}
export const searchPropertiesService = async (query, req) => {
  const models = await modelPromise;
  const {
    propertyType,
    bedrooms,
    bathrooms,
    furnishingStatus,
    minPrice,
    maxPrice,
    status,
    sortBy,
    city,
    district,
    keyword,
    listingType,
    limit = 6,
    page = 1,
  } = query;

  const whereClause = { isDeleted: false };

  if (propertyType) whereClause.propertyType = propertyType;
  if (bedrooms) whereClause.bedrooms = bedrooms;
  if (bathrooms) whereClause.bathrooms = bathrooms;
  if (furnishingStatus) whereClause.furnishingStatus = furnishingStatus;
  if (status) {
    whereClause.status = status;
  } else {
    // Only filter out SOLD/RENTED if no status filter is provided
    whereClause.status = { [Op.notIn]: ['SOLD', 'RENTED'] };
  }
  if (listingType) whereClause.listingType = listingType;
  if (city) whereClause.city = city;
  if (district) whereClause.district = district;

  if (keyword) {
    whereClause[Op.or] = [
      { propertyName: { [Op.iLike]: `%${keyword}%` } },
      { city: { [Op.iLike]: `%${keyword}%` } },
      { district: { [Op.iLike]: `%${keyword}%` } },
    ];
  }

  if (minPrice || maxPrice) {
    whereClause.propertyPrice = {};
    if (minPrice) whereClause.propertyPrice[Op.gte] = minPrice;
    if (maxPrice) whereClause.propertyPrice[Op.lte] = maxPrice;
  }

  let order = [];
  if (sortBy === 'price_asc') order.push(['propertyPrice', 'ASC']);
  else if (sortBy === 'price_desc') order.push(['propertyPrice', 'DESC']);
  else if (sortBy === 'recent') order.push(['createdAt', 'ASC']);
  else order.push(['createdAt', 'DESC']);

  const parsedLimit = parseInt(limit);
  const offset = (parseInt(page) - 1) * parsedLimit;

  const { rows: properties, count: total } = await models.Properties.findAndCountAll({
    where: whereClause,
    order,
    limit: parsedLimit,
    offset,
  });

  return {
    total,
    currentPage: parseInt(page),
    totalPages: Math.ceil(total / parsedLimit),
    properties,
  };
};


export const checkPropertyUserBookingStatus = async (propertyId, userId) => {
  const model = await modelPromise
  console.log(propertyId)
  console.log(userId)
  const booking = await model.TourRequest.findOne(
    {
      where:
      {
        propertyId: propertyId,
        userId: userId,
        status: {
          [Op.notIn]: [TOUR_STATUS_TYPES.COMPLETED, TOUR_STATUS_TYPES.CANCELED]
        }
      }
    }
  )
  console.log(booking)
  const canBook = !booking
  return {
    canBook
  }
}

export const getDashboardStatsService = async () => {
  const model = await modelPromise

  const now = new Date();
  const startOfThisMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const endOfThisMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59));

  const startOfLastMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  const endOfLastMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0, 23, 59, 59));

  const totalProperties = await model.Properties.count({ where: { isDeleted: false } });
  const occupiedUnits = await model.Properties.count({ where: { status: 'RENTED', isDeleted: false } });
  const vacantUnits = await model.Properties.count({ where: { status: 'AVAILABLE', isDeleted: false } });

  // Revenue from current month (SOLD or RENTED)
  const currentRevenueProps = await model.Properties.findAll({
    where: {
      isDeleted: false,
      status: { [Op.in]: ['SOLD', 'RENTED'] },
      createdAt: { [Op.between]: [startOfThisMonth, endOfThisMonth] }
    },
    attributes: ['propertyPrice']
  });

  const monthlyRevenue = currentRevenueProps.reduce((sum, prop) => {
    return sum + parseFloat(prop.propertyPrice || 0);
  }, 0);

  // Revenue from last month (SOLD or RENTED)
  const lastRevenueProps = await model.Properties.findAll({
    where: {
      isDeleted: false,
      status: { [Op.in]: ['SOLD', 'RENTED'] },
      createdAt: { [Op.between]: [startOfLastMonth, endOfLastMonth] }
    },
    attributes: ['propertyPrice']
  });

  const lastMonthlyRevenue = lastRevenueProps.reduce((sum, prop) => {
    return sum + parseFloat(prop.propertyPrice || 0);
  }, 0);

  const pct = (curr, prev) => {
    if (prev === 0) return '+0%';
    const diff = ((curr - prev) / prev) * 100;
    const sign = diff >= 0 ? '+' : '';
    return `${sign}${diff.toFixed(0)}%`;
  };

  return {
    totalProperties: { value: totalProperties, change: pct(totalProperties, totalProperties) }, // set to 0% change or leave as is
    occupiedUnits: { value: occupiedUnits, change: pct(occupiedUnits, occupiedUnits) },     // same here
    vacantUnits: { value: vacantUnits, change: pct(vacantUnits, vacantUnits) },
    monthlyRevenue: { value: monthlyRevenue, change: pct(monthlyRevenue, lastMonthlyRevenue) }
  };
};
