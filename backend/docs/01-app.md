# 01 — `backend/src/app.js` (The Main Express App)

**File:** `backend/src/app.js`

**Simple idea:** `app.js` is the main floor manager. It creates the Express app, attaches security and helper middlewares, connects the URL routes, and sets up error handling.

---

## How a Request Travels Through `src/`

1. **`backend/server.js`** starts the server, connects to MongoDB and Redis, and calls `createApp()` from `src/app.js`.
2. **`src/app.js`** receives the request and runs it through middlewares (`helmet`, `cors`, `express.json`, `requestIdMiddleware`).
3. **Routes** (like `system.routes.js`) match the URL (for example, `GET /api/health`) and send it to the right controller.
4. **Controllers** run the logic, talk to **Models** if needed, and send back a JSON response.
5. If no route matches, **`notFoundHandler`** returns a `404`. If an error happens, **`errorHandler`** catches it.

---

## Inside `createApp()` Step by Step

1. `const app = express()` — Creates a new Express application.
2. `app.set("trust proxy", true)` — Tells Express to trust proxy headers (useful when running behind Nginx or a load balancer so `req.ip` shows the real client IP).
3. `app.use(helmet())` — Adds helpful security HTTP headers automatically.
4. `app.use(cors(...))` — Allows frontend apps listed in `env.corsOrigin` (split by commas) to call this backend, with `credentials: true`.
5. `app.use(express.json({ limit: "1mb" }))` — Parses incoming JSON request bodies up to `1mb`.
6. `app.use(requestIdMiddleware)` — Gives every request a unique ID and logs how long it took.
7. The app mounts five route groups: `systemRoutes` at `/api`, then auth, courses, enrollments, and uploads at `/api/auth`, `/api/courses`, `/api/enrollments`, and `/api/uploads`. See the [complete API route diagram and endpoint reference](./08-api-routes.md).
8. `app.use(notFoundHandler)` — Catches any URL that did not match a route (`404 Not Found`).
9. `app.use(errorHandler)` — Catches any errors passed via `next(err)`.
10. `return app;` — Returns the configured app so `server.js` can start listening on it.
