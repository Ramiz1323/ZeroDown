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
