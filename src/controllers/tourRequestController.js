import {
    cancelTourRequestService,
    createTourRequestService,
    getAllTourRequestsService,
    getRecentTourRequestsService,
    getTourRequestByIdService,
    getTourRequestByUserIdService,
    rescheduleTourRequestService,
    searchTourRequestsService,
    updateTourStatusService
} from '../service/tourRequestService.js';
import catchAsync from '../utils/catchAsync.js';
import { tourRequestSchema } from '../validation/tourRequestSchema.js';

export const createTourRequest = catchAsync(async (req, res) => {
    const parsedTour = tourRequestSchema.parse(req.body)
    const newRequest = await createTourRequestService(parsedTour);
    return res.status(201).json({
        message: 'Tour request submitted successfully',
        tourData: newRequest
    });
});

export const updtateTourStatus = catchAsync(async (req, res) => {
    await updateTourStatusService(req.params.tourId, req.body.status);
    return res.status(201).json({
        message: 'Tour canceled successfully',
        cancel: true
    });
});

export const getAllTourRequests = catchAsync(async (req, res) => {
    const requests = await getAllTourRequestsService();
    return res.status(200).json(requests);
});

export const getTourById = catchAsync(async (req, res) => {
    const requests = await getTourRequestByIdService(req.params.id);
    return res.status(200).json(requests);
});

export const getTourByUserId = catchAsync(async (req, res) => {
    console.log(req.params.userId);
    const requests = await getTourRequestByUserIdService(req.params.userId);
    return res.status(200).json(requests);
});

export const cancelTourRequest = catchAsync(async (req, res) => {
    const canceled = await cancelTourRequestService(req.params.tourId)
    return res.json(canceled)
})

export const getRecentTourRequests = catchAsync(async (req, res) => {
    const recent = await getRecentTourRequestsService()
    return res.json(recent)
})

export const rescheduleTourRequest = catchAsync(async (req, res) => {
    const { tourId } = req.params;
    const { preferredDate, preferredTime } = req.body;

    const rescheduledTour = await rescheduleTourRequestService(tourId, {
        preferredDate,
        preferredTime
    });

    return res.status(200).json({
        message: 'Tour rescheduled successfully',
        tourData: rescheduledTour
    });
});

export const searchTourRequests = catchAsync(async (req, res) => {
    const result = await searchTourRequestsService(req.query);
    return res.status(200).json({
        success: true,
        ...result
    });
});