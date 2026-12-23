import { isDBReady } from "../../config/db.js";
import { env } from "../../config/env.js";
import { isRedisReady } from "../../config/redis.js";

export function getInstanceInfo(_req, res) {
  res.json({
    instance: env.instanceId,
    port: env.port,
    pid: process.pid,
    uptimeSeconds: Math.floor(process.uptime()),
    status: "running",
  });
}

export function getHealth(_req, res) {
  res.json({
    status: "ok",
    instance: env.instanceId,
    timestamp: new Date().toISOString(),
  });
}

export async function getReadiness(_req, res) {
  const dbReady = isDBReady();
  const redisConfigured = Boolean(env.redisUrl);
  const redisReady = redisConfigured ? await isRedisReady() : true;

  const ready = dbReady && redisReady;

  res.status(ready ? 200 : 503).json({
    status: ready ? "ready" : "not ready",
    instance: env.instanceId,
    checks:{
        mongodb: dbReady ? "ready" : "not ready",
        redis: redisConfigured ? (redisReady ? "ready" : "not ready") : "not configured"
    },
    timestamp: new Date().toISOString(),
  });
}

export async function getSlowResponse(req, res) {
    const requestedMs = Number(req.query.ms) || 5000;
    const delayMs = Math.min(Math.max(Number.isFinite(requestedMs) ? requestedMs : 3000, 100), 30000); 

    await new Promise(resolve => setTimeout(resolve, delayMs));

    res.json({
        instance: env.instanceId,
        port: env.port,
        delayedMs: delayMs,
        status: "completed",
        timestamp: new Date().toISOString(),
    });
}

export function triggerTestError(_req, _res, next) {
    const err = new Error('Simulated production error from /api/test-error endpoint');
    err.statusCode = 500;
    next(err);
}
