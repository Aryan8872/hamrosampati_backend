import { Router } from "express";
import upload from "../config/multer.js";
import { checkPropertyUserBookingStatusController, createProperty, deletePropertyById,adminDashboardStats, getAllProperty, getFeaturedProperties, getPropertyById, getPropertyByType, getRecentProperties, searchProperty, updatePropertyById } from "../controllers/propertyController.js";
import { authenticateJWT } from "../middleware/auth.js";
import "../startegies/localStrategy.js";
const propertyRouter = Router();


propertyRouter.post("/property/", upload.array('images', 5), createProperty);


propertyRouter.get("/property/", authenticateJWT, getAllProperty);
propertyRouter.get("/property/recent", getRecentProperties)
propertyRouter.get("/property/featured/", getFeaturedProperties);
propertyRouter.put("/property/:id", upload.array('images', 5), updatePropertyById)
propertyRouter.get('/property/:id', getPropertyById);
propertyRouter.get('/property/type/:type', getPropertyByType);
propertyRouter.delete('/property/:id', deletePropertyById);
propertyRouter.get("/search/property", searchProperty)
propertyRouter.get("/property/recent", getRecentProperties)
propertyRouter.get("/property/stats/admin/dashboard",adminDashboardStats)
propertyRouter.get("/property/:propertyId/user/:userId/booking", checkPropertyUserBookingStatusController)

export default propertyRouter;