# 03 — `backend/src/features/auth/` (Authentication)

In this project, `features/` organizes code **by feature**. Each feature usually has:
- `*.model.js` — Database blueprint
- `*.controller.js` — Request/response logic
- `*.routes.js` — URL endpoints

The `auth/` folder handles **Authentication** — letting users create an account, log in, and view their profile using **JWT (JSON Web Tokens)** and **bcrypt** password hashing.

---

## 1. `user.model.js` — User Database Blueprint

**Simple idea:** Defines what a "User" document looks like in MongoDB.

**Fields in `userSchema`:**
- `name`: `String`, required, trimmed (removes extra spaces).
- `email`: `String`, required, `unique: true`, trimmed, and automatically converted to `lowercase`.
- `password`: `String`, required, trimmed (stores the **hashed** password, never plain text).
- `role`: `String`, can only be `'user'` or `'admin'`, defaults to `'user'`.
- `timestamps: true`: Mongoose automatically adds `createdAt` and `updatedAt` dates.

Exports the Mongoose model as `User`.

---

## 2. `auth.controller.js` — Auth Logic

Contains the helper and controller functions for authentication:

- **`signToken(user)`** *(internal helper)*:
  - Creates a JWT token containing `sub` (user ID), `email`, `name`, and `role`.
  - Signs it with `env.jwtSecret` and sets it to expire in `"7d"` (7 days).

- **`register(req, res, next)`**:
  1. Reads `name`, `email`, and `password` from `req.body`.
  2. Checks that all three exist and `password.length >= 6` (otherwise returns `400`).
  3. Checks if a user with that `email` already exists (returns `409` if duplicate).
  4. Hashes the password with `bcrypt.hash(password, 10)` so the real password is never saved.
  5. Creates the user in MongoDB with `User.create(...)`.
  6. Generates a JWT token with `signToken(user)` and returns `201 Created` with `{ message, token, user }`.

- **`login(req, res, next)`**:
  1. Checks that `email` and `password` are provided (returns `400` if missing).
  2. Finds the user by `email.toLowerCase()`.
  3. Compares the entered password with the stored hash using `bcrypt.compare(password, user.password)`. If no user or wrong password, returns `401`.
  4. Generates a token with `signToken(user)` and returns `200 OK` with `{ message, token, user }`.

- **`getProfile(req, res)`**:
  - Returns `200 OK` with `{ user: req.user }`.
  - `req.user` is attached earlier by the `requireAuth` middleware.

---

## 3. `auth.routes.js` — Auth URL Endpoints

Maps URLs to controller functions using `express.Router()`:
- `POST /register` -> `register`
- `POST /login` -> `login`
- `POST /me` -> `requireAuth`, then `getProfile` (protected route!)
- `// router.post('/logout', )` -> commented-out placeholder.

---

## Student Notes (Work in Progress)
When reading this folder, notice a few things that are still being wired up:
1. `auth.controller.js` calls `jwt.sign(...)`, so `import jwt from "jsonwebtoken";` will need to be added at the top when enabling auth.
2. `auth.routes.js` creates `router`, and will need `export default router;` at the bottom before `app.js` can mount it at `/api/auth`.
# 03 — `backend/src/features/auth/` (Authentication)

In this project, `features/` groups code **by feature**. Each feature usually has:
- `*.model.js` — What the data looks like in MongoDB (database blueprint)
- `*.controller.js` — The logic that handles requests and sends responses
- `*.routes.js` — The URL paths (endpoints) that connect to controllers

The `auth/` folder handles **user signup, login, and profile checking** using **bcrypt** (for password security) and **JWT** (for login tokens).

---

## 1. `user.model.js` — User Database Blueprint

**Simple Analogy:** A `Schema` is like a **registration form template**. Every user saved in MongoDB must follow these rules.

### Fields in `userSchema`:
- **`name`**: `String`, `required: true`, `trim: true` (removes extra spaces like `"  Ramiz  "` -> `"Ramiz"`).
- **`email`**: `String`, `required: true`, `unique: true` (two accounts cannot share the same email), `trim: true`, `lowercase: true` (`"Test@Mail.com"` -> `"test@mail.com"`).
- **`password`**: `String`, `required: true`, `trim: true` (stores the encrypted/hashed password, never the real password).
- **`role`**: `String`, `enum: ['user', 'admin']`, `default: 'user'` (only `'user'` or `'admin'` is allowed).
- **`timestamps: true`**: Automatically adds `createdAt` and `updatedAt` fields to every user document.

### Example of a User document saved in MongoDB:
```json
{
  "_id": "676a1234abcd5678ef901234",
  "name": "Aarav",
  "email": "aarav@example.com",
  "password": "$2b$10$hashedPasswordStringHere...",
  "role": "user",
  "createdAt": "2026-12-24T10:00:00.000Z",
  "updatedAt": "2026-12-24T10:00:00.000Z"
}
```

---

## 2. `auth.controller.js` — Auth Logic

**Simple Analogy:** If `auth.routes.js` is the receptionist, `auth.controller.js` is the **worker in the back office** who checks passwords, creates accounts, and issues ID cards (JWT tokens).

### Functions in this file:

1. **`signToken(user)`** *(helper function)*:
   - Creates a **JWT (JSON Web Token)** — think of it as a digitally signed VIP pass.
   - Inside the pass (`payload`), it stores: `sub` (user's MongoDB `_id`), `email`, `name`, and `role`.
   - Signs it using `env.jwtSecret` and sets `{ expiresIn: "7d" }` (valid for 7 days).

2. **`register(req, res, next)`**:
   - Reads `{ name, email, password }` from `req.body`.
   - Validates that all 3 are present and `password.length >= 6`. If not, returns `400 Bad Request`.
   - Checks `await User.findOne({ email: email.toLowerCase() })`. If found, returns `409 Conflict` (`"Email already registered"`).
   - Scrambles the password using `await bcrypt.hash(password, 10)` so even if someone sees the database, they cannot read the user's password.
   - Saves the new user with `User.create(...)`, creates a token with `signToken(user)`, and returns `201 Created`.

3. **`login(req, res, next)`**:
   - Checks that `email` and `password` are sent (else `400`).
   - Finds the user by `email.toLowerCase()`.
   - Uses `await bcrypt.compare(password, user.password)` to check if the typed password matches the hashed password in MongoDB. If not, returns `401 Unauthorized`.
   - If it matches, creates a token and returns `200 OK` with `{ message, token, user }`.

4. **`getProfile(req, res)`**:
   - Simply returns `200 OK` with `{ user: req.user }`.
   - Why does `req.user` already exist? Because the `requireAuth` middleware runs *before* `getProfile` and puts the decoded token data into `req.user`!

### Example (Register Request & Response):
- **Request:** `POST /api/auth/register`
  ```json
  {
    "name": "Aarav",
    "email": "aarav@example.com",
    "password": "mypassword123"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "message": "User created successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "676a1234abcd5678ef901234",
      "name": "Aarav",
      "email": "aarav@example.com",
      "role": "user"
    }
  }
  ```

---

## 3. `auth.routes.js` — Auth URL Endpoints

**Simple Analogy:** The **menu board** that connects URLs to controller functions:
- `POST /register` -> runs `register`
- `POST /login` -> runs `login`
- `POST /me` -> runs `requireAuth` (checks JWT token first!) and then `getProfile`
- `// router.post('/logout', )` -> commented-out placeholder for future logout logic.

### Example:
When a client calls `POST /me` with header `Authorization: Bearer eyJhbG...`:
1. `requireAuth` checks the token.
2. If valid, `getProfile` runs and returns `{ user: { sub, email, name, role, iat, exp } }`.

---

## Student Notes (Work in Progress)
When reading these files, notice two small unfinished items left by the developer:
1. `auth.controller.js` calls `jwt.sign(...)`, so `import jwt from "jsonwebtoken";` needs to be added at the top before running it.
2. `auth.routes.js` creates `const router = Router();`, and will need `export default router;` at the bottom before `app.js` can mount it at `/api/auth`.

