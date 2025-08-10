import {
  checkPropertyUserBookingStatus,
  createPropertyService,
  deletePropertyByIdService,
  getAllPropertyService,
  getDashboardStatsService,
  getFeaturedPropertiesService,
  getPropertyByIdService,
  getPropertyByTypeService,
  getRecentPropertiesService,
  searchPropertiesService,
  updatePropertyByIdService,
} from "../service/propertyService.js";
import catchAsync from "../utils/catchAsync.js";
import { propertySchema } from "../validation/propertySchema.js";

export const createProperty = catchAsync(async (req, res) => {
  const jsonParsedData = JSON.parse(req.body.data)
  const parsed = propertySchema.parse(jsonParsedData);
  const newProperty = await createPropertyService(parsed, req.files);
  return res.status(201).json({
    message: "Property created successfully",
    property: newProperty,
  });
});

export const getFeaturedProperties = catchAsync(async (req, res) => {
  const featuredProperty = await getFeaturedPropertiesService()
  return res.status(200).json({
    message: "found featured properties",
    featuredProperty: featuredProperty
  })
})

export const getAllProperty = catchAsync(async (req, res) => {
  const properties = await getAllPropertyService(req);
  return res.status(200).json({
    message: "Successfully retrieved all properties",
    properties,
    user: req.user
  });
});

export const getPropertyById = catchAsync(async (req, res) => {
  const property = await getPropertyByIdService(req.params.id, req);
  if (!property) {
    return res.status(404).json({ message: "Property not found" });
  }
  return res.status(200).json(property);
});

export const getPropertyByType = catchAsync(async (req, res) => {
  const properties = await getPropertyByTypeService(req.params.type);
  if (properties.length === 0) {
    return res.status(404).json({ message: "No properties found for this type" });
  }
  return res.status(200).json(properties);
});

export const deletePropertyById = catchAsync(async (req, res) => {
  await deletePropertyByIdService(req.params.id, req);
  return res.status(200).json({ message: "Deleted property successfully" });
});

export const updatePropertyById = catchAsync(async (req, res) => {
  const deletedImages = req.body.deletedImages ? JSON.parse(req.body.deletedImages) : [];
  const amneties = req.body.amneties ? JSON.parse(req.body.amneties) : []
  const updateData = {
    ...req.body,
    amneties: amneties,
  };
  await updatePropertyByIdService(req.params.id, updateData, req.files, deletedImages, req);
  return res.status(200).json({ message: "Successfully updated property" });
});

export const getRecentProperties = catchAsync(async (req, res) => {
  const properties = await getRecentPropertiesService();
  if (properties.length === 0) {
    return res.status(404).json({ message: "No recent properties found" });
  }
  return res.status(200).json(properties);
})

export const searchProperty = catchAsync(async (req, res) => {
  const searchResults = await searchPropertiesService(req.query, req);
  return res.status(200).json({ message: "Successfully found property", searchResults });
});
export const checkPropertyUserBookingStatusController = catchAsync(async (req, res) => {
  const propertyId = req.params.propertyId
  const userId = req.params.userId
  if (!propertyId || !userId) {
    return res.status(400).json({ error: "Missing propertyId or userId in params." });
  }
  const canBook = await checkPropertyUserBookingStatus(propertyId, userId)
  return res.status(200).json({ canBook })
})


export const adminDashboardStats = catchAsync(async (req, res) => {
  const stats = await getDashboardStatsService()
  return res.status(200).json(stats)
})