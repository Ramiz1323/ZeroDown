# 06 — `backend/src/shared/` (Logger & Middlewares)

This folder contains **reusable tools** shared across all features: a structured logger and Express middlewares.

---

## 1. `logger/logger.js` — Structured JSON Logger

**Simple idea:** Instead of random `console.log("hello")` messages, this prints clean **JSON log lines** so logs are easy to search and read in production.

**How it works:**
- `writeLog(level, message, meta = {})` builds a JSON object containing:
  - `timestamp` (ISO date string)
  - `level` (`'info'`, `'warn'`, or `'error'`)
  - `instance` (`env.instanceId`)
  - `port` (`env.port`)
  - `message`
  - any extra `meta` fields you pass in.
- Uses `console.error` for `'error'` and `console.log` for `'info'` and `'warn'`.
- Exports `logger.info(message, meta)`, `logger.warn(message, meta)`, and `logger.error(message, meta)`.

---

## 2. `middlewares/requestId.js` — Request Tracking & Timing

**Simple idea:** Gives every incoming HTTP request a unique ID badge and records how long it took.

**How it works:**
1. Checks if the caller already sent an `x-request-id` header; if not, generates one with `crypto.randomUUID()`.
2. Saves it on `req.requestId` and sends it back in the `X-Request-Id` response header.
3. Records `start = Date.now()`, listens for `res.on("finish", ...)`, and logs `"http_request"` with `requestId`, `method`, `path`, `statusCode`, `durationMs`, and `ip`.
4. Calls `next()` to pass the request to the next middleware/route.

---

## 3. `middlewares/auth.js` — Route Protection (`requireAuth`)

**Simple idea:** Acts like a security guard at the door of protected routes.

**How it works:**
1. Reads `req.headers.authorization`.
2. Checks that it starts with `'Bearer '` (otherwise returns `401` `"Missing or invalid Authorization header"`).
3. Extracts the token (`header.slice(7)`).
4. Verifies the token using `jwt.verify(token, env.jwtSecret)`.
5. If valid, saves the decoded user data onto `req.user` and calls `next()`.
6. If invalid or expired, returns `401` `"Invalid or expired token"`.

---

## 4. `middlewares/errorHandler.js` — 404 & Error Handling

Contains two middlewares registered at the end of `src/app.js`:

- **`notFoundHandler(req, res, next)`**:
  - Runs when no route matched the URL.
  - Sends `404` JSON with `{ error: 'Not Found', path: req.originalUrl, requestId: req.requestId }`.

- **`errorHandler(err, req, res, next)`**:
  - Runs whenever any route or middleware calls `next(err)`.
  - Picks a status code (`err.statusCode || 500`), and hides internal messages for `500+` errors (`'Internal Server Error'`).
  - Handles Mongoose `CastError` / `ValidationError` as `400`, and `MulterError` as `413` (if `LIMIT_FILE_SIZE`) or `400`.
  - Logs `'request_error'` with `requestId`, `method`, `path`, `statusCode`, and `error`.
  - *(Student Note: Currently it logs the error, and still needs a `res.status(status).json(...)` response at the end so the client doesn't hang waiting for a reply.)*
# 06 — `backend/src/shared/` (Logger & Middlewares)

This folder contains **reusable helper tools** used across the whole app:
1. `logger/logger.js` — Prints clean JSON logs
2. `middlewares/requestId.js` — Tracks every request with a unique ID and timer
3. `middlewares/auth.js` — Protects private routes using JWT
4. `middlewares/errorHandler.js` — Handles 404s and errors

---

## 1. `logger/logger.js` — Structured JSON Logger

**Simple Analogy:** Instead of messy `console.log("something happened")` text, `logger.js` prints **neat, structured JSON lines** so developers and log tools can easily search them.

### How it works:
- `writeLog(level, message, meta = {})` creates an object with:
  - `timestamp` (current ISO time)
  - `level` (`'info'`, `'warn'`, or `'error'`)
  - `instance` (`env.instanceId`)
  - `port` (`env.port`)
  - `message`
  - `...meta` (any extra key-value pairs you pass)
- Converts it to a string with `JSON.stringify(entry)`.
- Prints `'error'` using `console.error(line)`, and `'info'` / `'warn'` using `console.log(line)`.

### Example:
```js
logger.info("User logged in", { userId: "123" });
```
Output in terminal:
```json
{"timestamp":"2026-12-24T16:00:00.000Z","level":"info","instance":"backend-5020","port":5020,"message":"User logged in","userId":"123"}
```

---

## 2. `middlewares/requestId.js` — Request Tracking & Timing

**Simple Analogy:** Like a **hospital wristband** given at reception. Every request gets a unique ID badge so if an error happens later, you can trace all logs belonging to that exact request.

### How it works:
1. Checks if the incoming request already has an `x-request-id` header. If not, generates a random UUID with `crypto.randomUUID()`.
2. Saves it on `req.requestId` and sends it back in the response header `X-Request-Id`.
3. Records `const start = Date.now();`.
4. Uses `res.on("finish", ...)` — an event that runs automatically *after* the response has been sent to the user — and logs `"http_request"` with `durationMs: Date.now() - start`, `statusCode`, `method`, `path`, and `ip`.
5. Calls `next()` so Express continues to the next middleware/route.

### Example:
When someone calls `GET /api/health`, after the response finishes, the server logs:
```json
{"timestamp":"...","level":"info","instance":"backend-5020","port":5020,"message":"http_request","requestId":"9b1deb4d-...","method":"GET","path":"/api/health","statusCode":200,"durationMs":3,"ip":"::1"}
```

---

## 3. `middlewares/auth.js` — Route Protection (`requireAuth`)

**Simple Analogy:** A **security guard at a VIP door**. Nobody gets into protected routes without showing a valid JWT pass.

### How it works:
1. Reads `req.headers.authorization || ''`.
2. Checks if it starts with `'Bearer '`. If not, immediately stops and returns `401 Unauthorized` (`"Missing or invalid Authorization header"`).
3. Removes `'Bearer '` (7 characters) using `header.slice(7)` to get the raw token.
4. Verifies the token using `jwt.verify(token, env.jwtSecret)`.
5. If valid, saves the decoded payload into `req.user` and calls `next()` to let the request through.
6. If expired or tampered with, catches the error and returns `401` (`"Invalid or expired token"`).

### Example:
- **Without token:** `POST /api/auth/me` -> `401`: `{ "error": "Missing or invalid Authorization header" }`
- **With valid header** `Authorization: Bearer eyJhbG...` -> `req.user` is set to `{ sub: "...", email: "aarav@example.com", role: "user" }` and `next()` lets `getProfile` run.

---

## 4. `middlewares/errorHandler.js` — 404 & Error Handling

Contains two middlewares registered at the bottom of `src/app.js`:

- **`notFoundHandler(req, res, next)`**:
  - Runs when no route matched the URL.
  - Replies with `404` JSON: `{ error: 'Not Found', path: req.originalUrl, requestId: req.requestId }`.

- **`errorHandler(err, req, res, next)`**:
  - Runs whenever any route calls `next(err)`.
  - Uses `err.statusCode || 500`. For `500+` errors, hides technical details from users by using `'Internal Server Error'`.
  - Converts Mongoose `CastError` / `ValidationError` into `400 Bad Request`.
  - Converts `MulterError` (file upload errors) into `413` (file too large) or `400`.
  - Logs `'request_error'` via `logger.error(...)`.
  - *(Student Note: Currently `errorHandler` logs the error, and still needs a `res.status(status).json({ error: message, requestId: req.requestId })` line at the end so the client receives a reply instead of waiting.)*

### Example:
If a user requests `GET /api/does-not-exist`, `notFoundHandler` replies (`404`):
```json
{
  "error": "Not Found",
  "path": "/api/does-not-exist",
  "requestId": "9b1deb4d-..."
}
```

