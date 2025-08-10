import modelPromise from "../models/index.js";

export const addFavoriteService = async (userId, propertyId) => {
    const models = await modelPromise;

    // Check if an active favorite already exists
    const existing = await models.Favorite.findOne({
        where: { userId, propertyId, isDeleted: false }
    });

    if (existing) {
        // If exists, mark as deleted (unfavorite)
        await existing.update({ isDeleted: true });
        return { success: true, isFavorited: false };
    }

    // If no active favorite exists, either find or create
    const [favorite, created] = await models.Favorite.findOrCreate({
        where: { userId, propertyId },
        defaults: { isDeleted: false },
    });

    // If it was found but was previously deleted, restore it
    if (!created && favorite.isDeleted) {
        await favorite.update({ isDeleted: false });
    }

    return { success: true, isFavorited: true };
};



export const checkFavoriteStatusService = async (userId, propertyId) => {
    const models = await modelPromise;

    const favorite = await models.Favorite.findOne({
        where: { userId, propertyId, isDeleted: false },
    });

    return { isFavorited: !!favorite };
};

export const getFavoritesByUserService = async (userId) => {
    const models = await modelPromise;
    const favorites = await models.Favorite.findAll({
        where: { userId,isDeleted:false },
        include: [{
            model: models.Properties,
            as: 'property'
        }
        ]
    });

    return favorites;
};
