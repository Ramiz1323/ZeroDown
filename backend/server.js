import { createApp } from "./src/app.js";
import { connectDB } from "./src/config/db.js";
import { closeRedis, connectRedis } from "./src/config/redis.js";
import { logger } from "./src/shared/logger/logger.js";
import http from "http";
import { initSocket } from "./src/socket/index.js";
import { env } from "./src/config/env.js";
import mongoose from "mongoose";

async function bootstrap() {
    await connectDB();
    await connectRedis();

    const app = createApp();
    const server = http.createServer(app);
    initSocket(server);

    server.listen(env.port, env.host, () => {
        logger.info(`ZeroDown is listening `, {
            host: env.host,
            port: env.port,
            instanceId: env.instanceId,
            env: env.nodeEnv,
        });
    });

    const shutdown = async (signal) => {
        logger.warn('Graceful shutdown initiated', { signal });
        server.close(async () => {
            try{
                await closeRedis();
                if(mongoose.connection.readyState === 1){
                    await mongoose.connection.close();
                }
                logger.info('MongoDB connection closed');
                process.exit(0);
            }catch(err){
                logger.error('Error during graceful shutdown', { error: err.message });
                process.exit(1);
            }
        })

        setTimeout(() => {
            logger.error('Forceful shutdown after timeout');
            process.exit(1);
        }, 10000).unref();
    }

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((err) => {
    logger.error("Error during server bootstrap", { error: err.message });
    process.exit(1);
});