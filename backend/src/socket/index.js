import { env } from '../config/env';
import { getRedisClients } from '../config/redis';
import { logger } from '../shared/logger/logger';

const { Server } = require('socket.io');
const { createAdapter } = require('@socket.io/redis-adapter');

let io = null;

export function initSocket(httpServer){
    io = new Server(httpServer, {
        cors:{
            origin: env.corsOrigin.split(',').map(origin => origin.trim()),
            credentials: true
        }
    })

    const { pubClient, subClient } = getRedisClients();
    if(pubClient && subClient){
        io.adapter(createAdapter(pubClient, subClient));
        logger.info('Socket.IO Redis adapter attached');
    }else{
        logger.warn('Socket.IO Redis adapter not attached due to missing Redis clients');
    }

    io.on('connection', (socket) => {
        logger.info('Socket connected', { socketId: socket.id });

        socket.emit('server:welcome', {
            instance: env.instanceId,
            port: env.port,
            socketId: socket.id,
            timestamp: new Date().toISOString(),
        });

        socket.on('client:ping', (payload) => {
            io.emit('server:notification', {
                type: 'broadcast',
                fromInstance: env.instanceId,
                port: env.port,
                message: payload.message || 'Ping from client',
                timestamp: new Date().toISOString(),
            })
        })

        socket.on('disconnect', (reason) => {
            logger.info('Socket disconnected', { socketId: socket.id , reason});
        })
    })

    return io;
}

export function getIO() {
    return io;
}