// controllers/favoriteController.js
import { addFavoriteService, checkFavoriteStatusService, getFavoritesByUserService } from "../service/propertyFavoriteService.js";
import catchAsync from "../utils/catchAsync.js";

export const addFavorite = async (req, res, next) => {
    try {
        const { propertyId, userId } = req.body;
        const fav = await addFavoriteService(userId, propertyId);
        res.json(fav)
    } catch (err) {
        next(err);
    }
};

export const checkFavoriteStatus = catchAsync(async (req, res) => {
    const { userId, propertyId } = req.params;
    const result = await checkFavoriteStatusService(userId, propertyId);
    res.json(result);
})

export const getUserFavorites = async (req, res, next) => {
    try {
        const { userId } = req.params
        const favs = await getFavoritesByUserService(userId);
        res.json(favs);
    } catch (err) {
        next(err);
    }
};
