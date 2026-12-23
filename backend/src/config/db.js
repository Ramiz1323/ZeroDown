import mongoose from "mongoose";
import { logger } from "../shared/logger/logger.js";
import { env } from "./env.js";

export async function connectDB() {
  if (!env.mongodbUri) {
    logger.warn("MONGODB_URI is not set in environment variables");
    return false;
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 5000,
  });

  logger.info("Connected to MongoDB", {
    host: mongoose.connection.host,
    db: mongoose.connection.name,
  });
  return true;
}

export function isDBReady() {
  return mongoose.connection.readyState === 1;
}
