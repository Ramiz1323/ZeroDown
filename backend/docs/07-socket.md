# 07 — `backend/src/socket/index.js` (Real-Time WebSockets)

**File:** `backend/src/socket/index.js`

This file sets up **real-time, two-way communication** using **Socket.IO** (WebSockets), so the server can push live updates to connected browsers without the browser refreshing.

---

## Exported Functions

- **`initSocket(httpServer)`** — Attaches Socket.IO to the HTTP server created in `server.js`.
- **`getIO()`** — Lets other files access the `io` instance if they need to emit events.

---

## How `initSocket(httpServer)` Works

1. **Creates the Socket.IO server** with CORS settings matching `env.corsOrigin` (and `credentials: true`).
2. **Attaches the Redis Adapter** (using `pubClient` and `subClient` from `getRedisClients()`):
   - *Why?* If you run 2 or more backend servers (instances), a user connected to Server A can still receive broadcasts sent from Server B through Redis.
   - *(Student Note: `getRedisClients()` in `config/redis.js` is an `async` function, so `initSocket` will need `await getRedisClients()`—and to be `async`—for `pubClient` and `subClient` to be read properly.)*
3. **Listens for client connections (`io.on('connection', ...)`):**
   - Logs `"Socket connected"` with `socket.id`.
   - Immediately sends a `'server:welcome'` event to that client containing `instance`, `port`, `socketId`, and `timestamp`.
   - Listens for `'client:ping'` from the client and broadcasts `'server:notification'` to **all** connected clients via `io.emit(...)`.
   - Logs `"Socket disconnected"` with `socket.id` and `reason` when the user leaves.
