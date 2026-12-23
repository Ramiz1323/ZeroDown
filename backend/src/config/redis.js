import { createClient } from "redis";
import { env } from "./env.js";
import { logger } from "../shared/logger/logger.js";

let redisClient = null;
let pubClient = null;
let subClient = null;

export async function connectRedis() {
  if (!env.redisUrl) {
    logger.warn("REDIS_URL is not set in environment variables");
    return null;
  }

  redisClient = createClient({ url: env.redisUrl });
  redisClient.on("error", (err) =>
    logger.error("Redis Client Error", { error: err.message }),
  );

  await redisClient.connect();

  pubClient = redisClient.duplicate();
  subClient = redisClient.duplicate();
  pubClient.on("error", (err) =>
    logger.error("Redis Pub Client Error", { error: err.message }),
  );
  subClient.on("error", (err) =>
    logger.error("Redis Sub Client Error", { error: err.message }),
  );

  await Promise.all([pubClient.connect(), subClient.connect()]);
  logger.info("Connected to Redis", { url: env.redisUrl });

  return { redisClient, pubClient, subClient };
}

export async function getRedisClients() {
  if (!redisClient || !pubClient || !subClient) {
    logger.error("Redis clients are not initialized");
    return null;
  }
  return { redisClient, pubClient, subClient };
}

export async function isRedisReady() {
  if (!redisClient || !redisClient.isOpen) {
    return false;
  }

  try{
    const pong = await redisClient.ping();
    return pong === 'PONG';
  }catch{
    return false;
  }
}

export async function closeRedis() {
    const clients = [redisClient, pubClient, subClient].filter((c) => c && c.isOpen);
    await Promise.all(clients.map((c) => c.quit()));
}