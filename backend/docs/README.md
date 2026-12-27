# ZeroDown `backend/src` — Student Code Guide

Welcome! This `explanations/` folder explains **every file inside `backend/src/`** in simple, easy English so you can understand how the backend works step by step.

Think of `backend/src/` like a well-organized restaurant:
- **`config/`** = The utility room (power, water, fridge — environment settings, MongoDB, Redis).
- **`shared/`** = Tools used by everyone (security guard, receipt printer, error handler, logger).
- **`features/`** = Different departments/counters (Auth counter, Courses counter, System health counter).
- **`socket/`** = Live announcement speaker (real-time messages using Socket.IO).
- **`app.js`** = The main floor manager that connects everything together.

---

## `backend/src/` Folder Structure

```text
backend/src/
├── app.js                  # Sets up Express, middlewares, routes, and error handling
├── config/                 # Settings & database connections (env, MongoDB, Redis)
│   ├── env.js
│   ├── db.js
│   └── redis.js
├── features/               # App features grouped by topic
│   ├── auth/               # User signup, login, and profile
│   ├── courses/            # Course data & endpoints (currently a starter/WIP)
│   └── system/             # Server health, readiness, and test endpoints
├── shared/                 # Reusable helpers & middlewares used across features
│   ├── logger/
│   │   └── logger.js
│   └── middlewares/
│       ├── auth.js
│       ├── errorHandler.js
│       └── requestId.js
└── socket/                 # Real-time WebSocket setup (Socket.IO + Redis)
    └── index.js
```

---

## Recommended Reading Order

Read these guides in order to understand the whole `backend/src/` codebase:

| Step | Topic | Guide |
| :--- | :--- | :--- |
| 1 | Main Express App & Request Flow (`app.js`) | [01-app.md](./01-app.md) |
| 2 | Config, MongoDB & Redis (`config/`) | [02-config.md](./02-config.md) |
| 3 | Authentication Feature (`features/auth/`) | [03-features-auth.md](./03-features-auth.md) |
| 4 | Courses Feature (`features/courses/`) | [04-features-courses.md](./04-features-courses.md) |
| 5 | System & Health Feature (`features/system/`) | [05-features-system.md](./05-features-system.md) |
| 6 | Shared Logger & Middlewares (`shared/`) | [06-shared.md](./06-shared.md) |
| 7 | Real-Time WebSockets (`socket/`) | [07-socket.md](./07-socket.md) |
| 8 | Complete API Route Diagram & Endpoint Reference | [08-api-routes.md](./08-api-routes.md) |
