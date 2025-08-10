import redisClient from "./redisClient.js"

export const cacheValidator = async (cacheKey) => {
    console.log(cacheKey)
    const cachedData = await redisClient.get(cacheKey)
    if (cachedData) {
        await console.log(cachedData)
        return ({ status: true, cache: JSON.parse(cachedData) })
    }
    return ({ status: false, cache: null })
}

