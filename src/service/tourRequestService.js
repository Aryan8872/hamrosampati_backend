import { Op } from 'sequelize';
import { tourConfirmationTemplate } from '../email/tourConfirmation.js';
import { tourRescheduleTemplate } from '../email/tourReschedule.js';
import { tourStatusUpdateTemplate } from '../email/tourStatusUpdate.js';
import modelPromise from '../models/index.js';
import { TOUR_STATUS_TYPES } from '../utils/tourRequestTypes.js';
import { sendEmail } from './mailService.js';
import { createTourNotification } from './notificationService.js';

export const createTourRequestService = async (data) => {
  const models = await modelPromise;
  const userEmail = data.email
  const newBooking = await models.TourRequest.create(data);

  // Send confirmation email
  await sendEmail({
    to: userEmail,
    html: tourConfirmationTemplate(data.fullName, data.preferredDate),
    subject: "Tour booking confirmation"
  });

  // Create notification for admin
  const tourWithProperty = await models.TourRequest.findByPk(newBooking.tourRequestId, {
    include: [{ model: models.Properties }]
  });

  await createTourNotification(tourWithProperty, 'TOUR_CREATED', true);
  // Create notification for user
  await createTourNotification(tourWithProperty, 'TOUR_CREATED', false);

  return newBooking
};

export const updateTourStatusService = async (tourId, status) => {
  const models = await modelPromise;

  // Get tour data with property details (old status)
  const tourData = await models.TourRequest.findByPk(tourId, {
    include: [{ model: models.Properties }]
  });

  if (!tourData) {
    throw new Error('Tour request not found');
  }

  const oldStatus = tourData.status;

  await models.TourRequest.update(
    { status: status },
    { where: { tourRequestId: tourId } }
  );

  // Fetch the updated tour data (new status)
  const updatedTour = await models.TourRequest.findByPk(tourId, {
    include: [{ model: models.Properties }]
  });

  // Send email notification to user
  try {
    await sendEmail({
      to: updatedTour.email,
      html: tourStatusUpdateTemplate(updatedTour.fullName, status, updatedTour.Property?.propertyName),
      subject: `Tour Status Updated - ${status}`
    });
  } catch (emailError) {
    console.error('Failed to send status update email:', emailError);
  }

  // Create notification for user
  await createTourNotification({ ...updatedTour.dataValues, Property: updatedTour.Property, oldStatus, newStatus: status }, 'STATUS_CHANGED', false);

  // Create notification for admin
  await createTourNotification({ ...updatedTour.dataValues, Property: updatedTour.Property, oldStatus, newStatus: status }, 'STATUS_CHANGED', true);

  console.log("updated tour request", tourId);
};

export const getAllTourRequestsService = async () => {
  const models = await modelPromise;

  const requests = await models.TourRequest.findAll({
    include: [
      {
        model: models.User,
        attributes: ['id', 'email', 'phoneNumber']
      },
      { model: models.Properties }
    ]
  });
  return requests;
};

export const getTourRequestByIdService = async (tourId) => {
  const models = await modelPromise;

  console.log("cache miss getting tour request by id");
  const requests = await models.TourRequest.findByPk(tourId, {
    include: [
      {
        model: models.Properties,
      }
    ]
  });
  return requests;
};

export const getTourRequestByUserIdService = async (userId) => {
  const models = await modelPromise;

  const tourRequestsByUserId = await models.TourRequest.findAll({
    where: { userId: userId },
    include: [{
      model: models.Properties,
      as: 'Property',
    }]
  });

  const plainTourRequests = tourRequestsByUserId.map(request => {
    const plainData = request.toJSON();
    if (plainData.createdAt instanceof Date) {
      plainData.createdAt = plainData.createdAt.toISOString();
    }
    if (plainData.updatedAt instanceof Date) {
      plainData.updatedAt = plainData.updatedAt.toISOString();
    }
    if (plainData.Property && typeof plainData.Property.toJSON === 'function') {
      plainData.Property = plainData.Property.toJSON();
    }
    return plainData;
  });

  return tourRequestsByUserId;
};

export const cancelTourRequestService = async (id, req) => {
  const models = await modelPromise;

  // Get tour data with property details
  const tourData = await models.TourRequest.findByPk(id, {
    include: [{ model: models.Properties }]
  });

  if (!tourData) {
    throw new Error('Tour request not found');
  }

  await models.TourRequest.update(
    { status: TOUR_STATUS_TYPES.CANCELED },
    { where: { tourRequestId: id } }
  );

  // Send email notification to user
  try {
    await sendEmail({
      to: tourData.email,
      html: tourStatusUpdateTemplate(tourData.fullName, 'cancelled', tourData.Property?.propertyName),
      subject: 'Tour Request Cancelled'
    });
  } catch (emailError) {
    console.error('Failed to send cancellation email:', emailError);
  }

  // Create notification for user
  await createTourNotification(tourData, 'TOUR_CANCELLED', false);

  // Create notification for admin
  await createTourNotification(tourData, 'TOUR_CANCELLED', true);

  return ({ canceled: true });
};

export const getRecentTourRequestsService = async () => {
  const models = await modelPromise;

  const recentBookings = await models.TourRequest.findAll({
    order: [['createdAt', 'DESC']],
    limit: 4,
    include: [
      {
        model: models.User,
        attributes: ['id', 'fullName', 'email'],
      },
      {
        model: models.Properties,
      },
    ],
  });

  return { success: true, tourRequests: recentBookings };
}

export const rescheduleTourRequestService = async (tourId, rescheduleData) => {
  const models = await modelPromise;

  // Get tour data with property details
  const tourData = await models.TourRequest.findByPk(tourId, {
    include: [{ model: models.Properties }]
  });

  if (!tourData) {
    throw new Error('Tour request not found');
  }

  // Update tour with new date and time
  await models.TourRequest.update(
    {
      preferredDate: rescheduleData.preferredDate,
      preferredTime: rescheduleData.preferredTime
    },
    { where: { tourRequestId: tourId } }
  );

  // Get updated tour data
  const updatedTourData = await models.TourRequest.findByPk(tourId, {
    include: [{ model: models.Properties }]
  });

  // Send email notification to user
  try {
    await sendEmail({
      to: tourData.email,
      html: tourRescheduleTemplate(tourData.fullName, rescheduleData.preferredDate, rescheduleData.preferredTime, tourData.Property?.propertyName),
      subject: 'Tour Request Rescheduled'
    });
  } catch (emailError) {
    console.error('Failed to send reschedule email:', emailError);
  }

  // Create notification for user
  await createTourNotification(updatedTourData, 'TOUR_RESCHEDULED', false);

  // Create notification for admin
  await createTourNotification(updatedTourData, 'TOUR_RESCHEDULED', true);

  return updatedTourData;
};

export const searchTourRequestsService = async (query) => {
  const models = await modelPromise;

  const {
    search = '',
    status = '',
    startDate = '',
    endDate = '',
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'DESC'
  } = query;

  // Build where clause
  const whereClause = {};

  // Search in multiple fields
  if (search) {
    whereClause[Op.or] = [
      { fullName: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
      { phone: { [Op.iLike]: `%${search}%` } },
      { '$Property.propertyName$': { [Op.iLike]: `%${search}%` } },
      { '$Property.address$': { [Op.iLike]: `%${search}%` } }
    ];
  }

  // Status filter
  if (status && status !== 'all') {
    whereClause.status = status;
  }

  // Date range filter
  if (startDate && endDate) {
    whereClause.preferredDate = {
      [Op.between]: [startDate, endDate]
    };
  }

  // Pagination
  const offset = (page - 1) * limit;

  // Sorting
  const order = [[sortBy, sortOrder.toUpperCase()]];

  // Execute query with pagination
  const { rows: tourRequests, count: total } = await models.TourRequest.findAndCountAll({
    where: whereClause,
    include: [
      {
        model: models.User,
        attributes: ['id', 'email', 'phoneNumber']
      },
      {
        model: models.Properties,
        as: 'Property'
      }
    ],
    order,
    limit: parseInt(limit),
    offset,
    distinct: true
  });

  // Calculate pagination info
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    tourRequests,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: total,
      itemsPerPage: parseInt(limit),
      hasNextPage,
      hasPrevPage
    }
  };
};