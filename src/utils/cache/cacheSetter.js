import redisClient from "./redisClient.js";

export const cacheSetter = async (cacheKey, data, expiry = 3600) => {  // 1 hour default
    try {
        await redisClient.set(cacheKey, JSON.stringify(data), {
            EX: expiry,  
        });
        console.log("✅ Data cached with key:", cacheKey);
    } catch (error) {
        console.error("Error caching data:", error.message);
    }
};
