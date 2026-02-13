const { createClient }  = require('redis');

const redisClient = createClient({
      username: 'default',
    password: 'dFL8Z6VcIriCMQAWFCs5kwvmHdwRpsxm',
    socket: {
        host: 'redis-13954.crce179.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 13954
    }
});

module.exports = redisClient;