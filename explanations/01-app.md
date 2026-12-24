# 01 — `backend/src/app.js` (The Main Express App)

**File:** `backend/src/app.js`

---

## What is this file? (Simple Analogy)

Imagine a busy office building:
- Before any visitor can talk to a department (like Auth or System), they must pass through the **front desk**, **security check**, and **visitor badge desk**.
- **`app.js`** is that front desk and hallway manager. It sets up Express, adds security rules, attaches helper middlewares, and sends each request to the right route.

---

## How a Request Travels Through `src/`

1. **`backend/server.js`** starts the server, connects to MongoDB and Redis, and calls `createApp()` from `src/app.js`.
2. **`app.js`** receives every HTTP request (like `GET /api/health` or `POST /api/auth/login`).
3. It passes the request through **middlewares** (security headers, CORS check, JSON body reader, Request ID logger).
4. It checks the **routes** (for example, `/api/health` goes to `systemRoutes`).
5. The **controller** runs the logic and sends back a JSON answer.
6. If the URL does not exist, **`notFoundHandler`** replies with `404 Not Found`.
7. If something crashes or calls `next(err)`, **`errorHandler`** catches it.

---

## Detailed Explanation (Step by Step)

Inside `export function createApp()`:

1. **`const app = express();`**
   - Creates a brand-new Express application object.
2. **`app.set("trust proxy", true);`**
   - When your app is hosted behind a reverse proxy (like Nginx or a cloud load balancer), the proxy forwards the user's request to Node.js. This setting tells Express to trust the proxy's headers so `req.ip` shows the **real user's IP address** instead of the proxy's IP.
3. **`app.use(helmet());`**
   - `helmet` automatically adds protective HTTP headers (like hiding `X-Powered-By: Express` and preventing common browser attacks). You get extra security in one line.
4. **`app.use(cors({ origin: env.corsOrigin.split(",").map((origin) => origin.trim()), credentials: true }))`**
   - **CORS** (Cross-Origin Resource Sharing) controls *which* frontend websites are allowed to call this backend.
   - `env.corsOrigin` might be `"http://localhost:5173,http://localhost:3000"`. Splitting by `,` and trimming spaces turns it into a clean list: `["http://localhost:5173", "http://localhost:3000"]`.
   - `credentials: true` allows cookies or authorization headers to be sent.
5. **`app.use(express.json({ limit: "1mb" }));`**
   - Lets Express read JSON data sent in `req.body` (like `{ "email": "a@b.com" }`), while blocking huge payloads over `1mb` so nobody can flood the server.
6. **`app.use(requestIdMiddleware);`**
   - Runs our custom middleware from `shared/middlewares/requestId.js` to give every request a unique ID and measure how many milliseconds it took.
7. **`app.use("/api", systemRoutes);`**
   - Connects all routes from `features/system/system.routes.js` under `/api`.
   - Notice lines 27–30 are commented out (`// app.use("/api/auth", );`, `// app.use("/api/courses", );`, etc.) — these are placeholders for future features.
8. **`app.use(notFoundHandler);`**
   - Placed **after** all valid routes. If a request reaches here, no route matched, so it sends a `404` JSON response.
9. **`app.use(errorHandler);`**
   - Placed **last**. Express knows a function with 4 parameters `(err, req, res, next)` is an error handler.

---

## Example: What Happens When a Browser Calls `GET /api/health`?

1. Browser (`http://localhost:5173`) sends `GET http://localhost:5020/api/health`.
2. `helmet` adds security headers.
3. `cors` checks if `http://localhost:5173` is allowed — **Yes!**
4. `express.json` checks for JSON body (none for `GET`).
5. `requestIdMiddleware` generates an ID like `X-Request-Id: 8c1e...` and starts a timer.
6. `app.use("/api", systemRoutes)` matches `/health` inside `systemRoutes` and runs `getHealth`.
7. Server replies:
   ```json
   {
     "status": "ok",
     "instance": "backend-5020",
     "timestamp": "2026-12-24T16:00:00.000Z"
   }
   ```
8. If the browser instead called `GET /api/unknown`, none of the routes match, so `notFoundHandler` replies with `404`:
   ```json
   {
     "error": "Not Found",
     "path": "/api/unknown",
     "requestId": "8c1e..."
   }
   ```
