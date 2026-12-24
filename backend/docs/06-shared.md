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
