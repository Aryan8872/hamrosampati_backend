import { createClient } from "redis";



const redisClient = await createClient({
    socket: {
        host: 'redis',
        port: 6379,
    },
})
    .on('error', (err) => console.log('Redis client error', err))

await redisClient.connect()


export default redisClient

