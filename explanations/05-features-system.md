# 05 — `backend/src/features/system/` (System & Health Endpoints)

This folder provides **system monitoring and testing endpoints**. These are super useful in production (and in "ZeroDown" zero-downtime deployments!) so load balancers and developers can check if the server is alive and ready.

All routes here are mounted under `/api` in `src/app.js`.

---

## 1. `system.routes.js` — System Endpoints

Maps 5 `GET` routes to `system.controller.js`:
- `GET /api/instance` -> `getInstanceInfo`
- `GET /api/health` -> `getHealth`
- `GET /api/readiness` -> `getReadiness`
- `GET /api/slow` -> `getSlowResponse`
- `GET /api/test-error` -> `triggerTestError`

---

## 2. `system.controller.js` — System Logic

- **`getInstanceInfo(_req, res)`**:
  - Returns details about *which* backend server instance answered the request: `instance` (`env.instanceId`), `port`, `pid` (process ID), `uptimeSeconds`, and `status: "running"`.

- **`getHealth(_req, res)`**:
  - A quick "liveness" check. Immediately returns `{ status: "ok", instance, timestamp }` to show the Node.js server is alive.

- **`getReadiness(_req, res)`**:
  - A deeper check to see if the server is **ready to handle real traffic**.
  - Checks `isDBReady()` (MongoDB) and `isRedisReady()` (if `env.redisUrl` is configured).
  - Returns `200` (`status: "ready"`) if both are ready, or `503` (`status: "not ready"`) if either one is down.

- **`getSlowResponse(req, res)`**:
  - Simulates a slow API call (useful for testing timeouts or graceful shutdowns).
  - Reads `?ms=...` from the query string (defaults to `5000` ms, clamped between `100` ms and `30000` ms), waits with `setTimeout`, and then replies.

- **`triggerTestError(_req, _res, next)`**:
  - Intentionally creates an error (`statusCode = 500`) and passes it to `next(err)` so you can test whether `errorHandler` logs and handles errors properly.
# 05 — `backend/src/features/system/` (System & Health Endpoints)

This folder is **fully working** and gives you **monitoring and testing endpoints**.
In a "ZeroDown" (zero-downtime deployment) project, load balancers constantly ask the server: *"Are you alive? Are you ready for users?"* — that is what these endpoints answer!

All routes here are mounted under `/api` in `src/app.js`.

---

## 1. `system.routes.js` — System Endpoints

Maps 5 `GET` URLs to `system.controller.js` and exports `router` as default:
- `GET /api/instance` -> `getInstanceInfo`
- `GET /api/health` -> `getHealth`
- `GET /api/readiness` -> `getReadiness`
- `GET /api/slow` -> `getSlowResponse`
- `GET /api/test-error` -> `triggerTestError`

### Example:
In `src/app.js`:
```js
app.use("/api", systemRoutes);
```
Because `systemRoutes` has `router.get("/health", getHealth)`, combining `/api` + `/health` creates the full URL `GET /api/health`.

---

## 2. `system.controller.js` — System Logic

Let's look at each of the 5 functions and an example response for each:

### A. `getInstanceInfo(_req, res)`
**Purpose:** Tells you *which* server copy answered your request (great when running multiple servers behind a load balancer).
- **Example (`GET /api/instance`):**
  ```json
  {
    "instance": "backend-5020",
    "port": 5020,
    "pid": 14820,
    "uptimeSeconds": 125,
    "status": "running"
  }
  ```

### B. `getHealth(_req, res)`
**Purpose:** A fast **liveness check** ("Is the Node.js process alive?").
- **Example (`GET /api/health`):**
  ```json
  {
    "status": "ok",
    "instance": "backend-5020",
    "timestamp": "2026-12-24T16:00:00.000Z"
  }
  ```

### C. `getReadiness(_req, res)`
**Purpose:** A **readiness check** ("Are MongoDB and Redis connected so we can serve real users?").
- Calls `isDBReady()` (from `config/db.js`).
- If `env.redisUrl` is set, calls `await isRedisReady()` (from `config/redis.js`); otherwise treats Redis as `true` (not required).
- If both are ready -> returns **HTTP `200`** with `status: "ready"`.
- If either is down -> returns **HTTP `503`** (Service Unavailable) with `status: "not ready"`.
- **Example (`GET /api/readiness` when MongoDB is up and Redis is not configured):**
  ```json
  {
    "status": "ready",
    "instance": "backend-5020",
    "checks": {
      "mongodb": "ready",
      "redis": "not configured"
    },
    "timestamp": "2026-12-24T16:00:00.000Z"
  }
  ```

### D. `getSlowResponse(req, res)`
**Purpose:** Intentionally waits before replying. Useful for testing slow requests or graceful shutdowns (making sure the server finishes in-flight requests before turning off).
- Reads `req.query.ms` (defaults to `5000` ms).
- Clamps the delay between `100` ms (minimum) and `30000` ms (maximum, 30 seconds) using `Math.min(Math.max(...))`.
- Waits using `await new Promise(resolve => setTimeout(resolve, delayMs));`.
- **Example (`GET /api/slow?ms=2000`):** Waits 2 seconds, then replies:
  ```json
  {
    "instance": "backend-5020",
    "port": 5020,
    "delayedMs": 2000,
    "status": "completed",
    "timestamp": "2026-12-24T16:00:02.000Z"
  }
  ```

### E. `triggerTestError(_req, _res, next)`
**Purpose:** Intentionally triggers an error to test `errorHandler`.
- Creates `new Error('Simulated production error from /api/test-error endpoint')`, sets `err.statusCode = 500`, and calls `next(err)` to jump straight to `errorHandler`.
- **Example (`GET /api/test-error`):** Immediately sends the error to `shared/middlewares/errorHandler.js` for logging.

