import redisClient from "./redisClient.js";

export const clearCache = async (key) => {
    try {
        await redisClient.del(key);
    } catch (err) {
        console.error('Error clearing cache:', err);
    }
};