import { Router } from "express";
import { cancelTourRequest, createTourRequest, getAllTourRequests, getRecentTourRequests, getTourById, getTourByUserId, searchTourRequests, updtateTourStatus, rescheduleTourRequest } from "../controllers/tourRequestController.js";
import { validate } from "../middleware/validator.js";
import "../startegies/localStrategy.js";
import { tourRequestSchema } from "../validation/tourRequestSchema.js";
const tourRouter = Router();

tourRouter.post("/", validate(tourRequestSchema), createTourRequest);
tourRouter.get("/", getAllTourRequests);
tourRouter.get("/search", searchTourRequests);
tourRouter.get("/data/:id", getTourById)
tourRouter.put("/cancel/:tourId",cancelTourRequest)
tourRouter.get("/data/user/:userId", getTourByUserId)
tourRouter.put("/update-status/:tourId", updtateTourStatus)
tourRouter.put("/reschedule/:tourId", rescheduleTourRequest)
tourRouter.get("/recent",getRecentTourRequests)
export default tourRouter;