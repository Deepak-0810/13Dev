const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-14851.c264.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 14851
    }
});

module.exports = redisClient;