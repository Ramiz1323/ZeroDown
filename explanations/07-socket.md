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
# 07 — `backend/src/socket/index.js` (Real-Time WebSockets)

**File:** `backend/src/socket/index.js`

---

## What is this file? (Simple Analogy)

Normal HTTP requests are like **sending a letter**: you ask the server a question, it replies once, and the conversation ends.
**Socket.IO (WebSockets)** is like a **live phone call**: the browser and server stay connected so the server can push instant notifications at any time without the user refreshing the page.

---

## Exported Functions

- **`initSocket(httpServer)`** — Attaches Socket.IO to the HTTP server created in `server.js`.
- **`getIO()`** — Returns the `io` object so any other file in the backend can send real-time events.

---

## Step-by-Step Explanation of `initSocket(httpServer)`

1. **Create the Socket.IO server:**
   ```js
   io = new Server(httpServer, {
     cors: {
       origin: env.corsOrigin.split(',').map(origin => origin.trim()),
       credentials: true
     }
   })
   ```
   Allows the frontend origins listed in `env.corsOrigin` to open a WebSocket connection.

2. **Attach the Redis Adapter:**
   - Calls `getRedisClients()` to get `pubClient` and `subClient`.
   - If both exist, attaches `io.adapter(createAdapter(pubClient, subClient))`.
   - **Why is this cool?** Imagine User 1 is connected to Backend Server A (`port 5020`), and User 2 is connected to Backend Server B (`port 5021`). With the Redis adapter, when Server A broadcasts a message, Redis forwards it to Server B so **User 2 also receives it**!
   - *(Student Note: `getRedisClients()` in `config/redis.js` is an `async` function, so `initSocket` will need `await getRedisClients()` — and to be marked `async` — for `pubClient` and `subClient` to resolve properly.)*

3. **Handle client connections (`io.on('connection', (socket) => { ... })`):**
   - Runs every time a user opens the app in their browser.
   - Logs `"Socket connected"` with `socket.id`.
   - **Sends a welcome message** only to that user (`socket.emit('server:welcome', ...)`).
   - **Listens for `'client:ping'`** from that user, and **broadcasts `'server:notification'`** to *everyone* connected (`io.emit(...)`).
   - **Listens for `'disconnect'`** and logs `"Socket disconnected"` with the `reason` when the user closes the tab.

---

## Example: Live Chat / Ping Flow

1. **User opens the page** -> Server immediately sends `'server:welcome'` to that user:
   ```json
   {
     "instance": "backend-5020",
     "port": 5020,
     "socketId": "abc123XYZ",
     "timestamp": "2026-12-24T16:00:00.000Z"
   }
   ```
2. **User clicks a "Send Ping" button** -> Browser emits `'client:ping'` with `{ "message": "Hello class!" }`.
3. **Server receives it** and broadcasts `'server:notification'` to **all** connected students:
   ```json
   {
     "type": "broadcast",
     "fromInstance": "backend-5020",
     "port": 5020,
     "message": "Hello class!",
     "timestamp": "2026-12-24T16:00:05.000Z"
   }
   ```

