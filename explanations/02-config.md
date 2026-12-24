# 02 — `backend/src/config/` (Settings & Connections)

This folder holds **3 files** that configure your app and connect it to external services:
1. `env.js` — Reads secret settings from `.env`
2. `db.js` — Connects to MongoDB
3. `redis.js` — Connects to Redis

---

## 1. `env.js` — Environment Variables

**Simple Analogy:** Think of `env.js` as a **locked settings drawer**. Instead of writing passwords, database links, and port numbers directly inside your code (which is unsafe if you push code to GitHub), you put them in a `.env` file and `env.js` reads them safely.

### How it works:
1. `dotenv.config();` loads everything from `backend/.env` into `process.env`.
2. Reads `nodeEnv` (defaults to `'development'`) and `jwtSecret` (defaults to `''`).
3. **Production Safety Guard:**
   ```js
   if (nodeEnv === 'production' && jwtSecret.length < 32) {
     throw new Error('JWT_SECRET must be set to at least 32 characters in production');
   }
   ```
   If you deploy to production with a weak or missing `JWT_SECRET`, the app refuses to start. This protects user login tokens from being guessed.
4. Exports an `env` object with safe fallback defaults:
   - `host`: `'127.0.0.1'`
   - `port`: `Number(process.env.PORT || 5020)` (converts text `"5020"` into the number `5020`)
   - `instanceId`: `` `backend-${process.env.PORT || 5020}` `` (for example, `"backend-5020"`)
   - `jwtSecret`: `jwtSecret || 'default-secret-key'`
   - `corsOrigin`: `'http://localhost:5173'`
   - `mongodbUri`: `''`
   - `redisUrl`: `''`
   - `uploadDir`: `'./uploads'`

### Example:
If your `.env` file has:
```env
PORT=5021
CORS_ORIGIN=http://localhost:5173
```
Then anywhere in your code, you can write:
```js
import { env } from "./config/env.js";
console.log(env.port);       // 5021 (number)
console.log(env.instanceId); // "backend-5021"
```

---

## 2. `db.js` — MongoDB Connection

**Simple Analogy:** `db.js` is the **telephone line** between your Node.js server and your MongoDB database.

### How it works:
- **`connectDB()`** (`async` function):
  1. Checks `if (!env.mongodbUri)`. If you forgot to set `MONGODB_URI`, it logs a warning and returns `false` instead of crashing immediately.
  2. Sets `mongoose.set("strictQuery", true);` so Mongoose handles query filters strictly.
  3. Calls `await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 5000 });` — tries to connect to MongoDB, and gives up after 5 seconds (5000 ms) if MongoDB is unreachable.
  4. Logs `"Connected to MongoDB"` with the database `host` and `db` name, then returns `true`.
- **`isDBReady()`**:
  - Checks `mongoose.connection.readyState === 1`.
  - In Mongoose, `readyState` values are: `0` = disconnected, `1` = connected, `2` = connecting, `3` = disconnecting.
  - So `isDBReady()` returns `true` only when fully connected.

### Example:
In `server.js` at startup:
```js
await connectDB(); // Logs: {"level":"info","message":"Connected to MongoDB", ...}
```
And in `system.controller.js` when someone visits `/api/readiness`:
```js
const dbReady = isDBReady(); // true if MongoDB is connected, false if down
```

---

## 3. `redis.js` — Redis Connection

**Simple Analogy:** Redis is like a **super-fast whiteboard** in memory. Even more importantly here, it acts like a **walkie-talkie system** so if you run 2 copies of this backend server (for example on port `5020` and port `5021`), they can still pass Socket.IO messages to each other!

### Why 3 Redis clients?
- `redisClient`: The main connection used to check health (`ping`).
- `pubClient` (**Publisher**): Sends out messages to Redis channels.
- `subClient` (**Subscriber**): Listens for messages from Redis channels.
*(Socket.IO's Redis adapter requires separate `pub` and `sub` connections because a Redis client in subscribe mode cannot run normal commands at the same time.)*

### Functions explained:
- **`connectRedis()`**:
  - If `env.redisUrl` is empty, logs a warning and returns `null`.
  - Creates `redisClient`, attaches an `"error"` listener so errors are logged cleanly, and connects.
  - Uses `redisClient.duplicate()` to create `pubClient` and `subClient`, attaches error listeners, and connects both together with `Promise.all([pubClient.connect(), subClient.connect()])`.
- **`getRedisClients()`**:
  - Returns `{ redisClient, pubClient, subClient }` if all three are ready; otherwise logs an error and returns `null`.
- **`isRedisReady()`**:
  - Checks if `redisClient && redisClient.isOpen`, then sends `await redisClient.ping()`. If Redis replies `'PONG'`, returns `true`; otherwise `false`.
- **`closeRedis()`**:
  - Finds all open clients and calls `c.quit()` cleanly when the server shuts down.

### Example:
When `isRedisReady()` runs during `/api/readiness`:
```text
App  --->  Redis: PING
Redis ---> App:   PONG
Result: isRedisReady() returns true!
```
