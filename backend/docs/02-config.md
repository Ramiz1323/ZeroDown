# 02 — `backend/src/config/` (Settings & Connections)

This folder stores **configuration and connection code** — everything the app needs to start up and talk to external services (MongoDB and Redis).

---

## 1. `env.js` — Environment Variables

**Simple idea:** Keeps all secret keys, ports, and URLs in one safe place instead of hardcoding them in your code.

**How it works:**
1. Calls `dotenv.config()` to load values from the `.env` file into `process.env`.
2. Reads `NODE_ENV` (defaults to `'development'`) and `JWT_SECRET` (defaults to `''`).
3. **Safety check:** If `nodeEnv === 'production'` and `jwtSecret` is shorter than 32 characters, it throws an error and stops the app so you don't accidentally run production with a weak secret.
4. Exports an `env` object with clean defaults:
   - `nodeEnv`: `'development'` (or `NODE_ENV`)
   - `host`: `'127.0.0.1'` (or `HOST`)
   - `port`: `5020` (or `Number(process.env.PORT || 5020)`)
   - `instanceId`: `'backend-5020'` (or `INSTANCE_ID`) — helpful when running multiple copies of the server.
   - `jwtSecret`: `JWT_SECRET` or `'default-secret-key'` (in non-production)
   - `corsOrigin`: `'http://localhost:5173'` (or `CORS_ORIGIN`)
   - `mongodbUri`: `MONGODB_URI` or `''`
   - `redisUrl`: `REDIS_URL` or `''`
   - `uploadDir`: `'./uploads'` (or `UPLOAD_DIR`)

---

## 2. `db.js` — MongoDB Connection

**Simple idea:** Connects your app to MongoDB using Mongoose, and lets other files check if the database is ready.

**Functions exported:**
- **`connectDB()`**:
  - If `env.mongodbUri` is empty, it logs a warning and returns `false` (does not crash).
  - Sets `mongoose.set("strictQuery", true)`.
  - Connects to MongoDB with a 5-second timeout (`serverSelectionTimeoutMS: 5000`).
  - Logs `"Connected to MongoDB"` with the `host` and `db` name, then returns `true`.
- **`isDBReady()`**:
  - Returns `true` if `mongoose.connection.readyState === 1` (meaning connected), otherwise `false`.
  - Used by `/api/readiness` in `system.controller.js`.

---

## 3. `redis.js` — Redis Connection

**Simple idea:** Redis is a super-fast in-memory store. Here it is also used so multiple backend server instances can share real-time Socket.IO messages.

**Why are there 3 clients (`redisClient`, `pubClient`, `subClient`)?**
- `redisClient`: The main Redis connection.
- `pubClient` & `subClient`: Duplicates of the main client used for **Publish / Subscribe** messaging (needed by the Socket.IO Redis adapter).

**Functions exported:**
- **`connectRedis()`**:
  - If `env.redisUrl` is missing, logs a warning and returns `null`.
  - Creates `redisClient`, attaches an error logger, and connects.
  - Duplicates it into `pubClient` and `subClient`, attaches error loggers, and connects both using `Promise.all`.
  - Returns `{ redisClient, pubClient, subClient }`.
- **`getRedisClients()`**:
  - Returns `{ redisClient, pubClient, subClient }` if all three are initialized, or logs an error and returns `null`.
- **`isRedisReady()`**:
  - Checks if `redisClient` exists and `isOpen`, then sends a `ping()`. Returns `true` if Redis replies `'PONG'`, otherwise `false`.
- **`closeRedis()`**:
  - Cleanly closes (`quit()`) any open Redis clients when the server shuts down.
