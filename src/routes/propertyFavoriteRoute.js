
import { Router } from "express";
import { addFavorite, checkFavoriteStatus, getUserFavorites } from "../controllers/propertyFavoriteController.js";


const favroiteRoute = Router();



favroiteRoute.post("/add", addFavorite);
favroiteRoute.get("/status/:propertyId/:userId", checkFavoriteStatus);
favroiteRoute.get("/:userId", getUserFavorites);

export default favroiteRoute;
