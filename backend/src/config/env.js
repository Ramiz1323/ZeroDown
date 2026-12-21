import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET || '';

if (nodeEnv === 'production' && jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters in production');
}

export const env ={
    nodeEnv,
    host: process.env.HOST || '127.0.0.1',
    port: Number(process.env.PORT || 5020),
    instanceId: process.env.INSTANCE_ID || `backend-${process.env.PORT || 5020}`,
    jwtSecret: jwtSecret || 'default-secret-key',
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    mongodbUri: process.env.MONGODB_URI || '',
    redisUrl: process.env.REDIS_URL || '',
    uploadDir: process.env.UPLOAD_DIR || './uploads',
}