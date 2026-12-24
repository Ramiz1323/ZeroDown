# 04 — `backend/src/features/courses/` (Courses Feature)

This folder is the **starter template** for the Courses feature (creating, listing, updating, and deleting courses). Right now it is a work in progress.

---

## 1. `course.model.js` — Course Blueprint

**Simple idea:** Defines what a Course looks like in MongoDB.

**Fields in `courseSchema`:**
- `title`: `String`, required, trimmed.
- `description`: `String`, required, trimmed.
- `level`: `String`, required, must be one of `"beginner"`, `"intermediate"`, or `"advanced"`.
- `instructor`: `String`, defaults to `"ZeroDown Mentor"`.

*(Note: `mongoose.model('Course', courseSchema)` is not exported yet — it's ready to be exported when implementing the feature.)*

---

## 2. `course.controller.js` — Empty Controller Stubs

Currently contains 5 empty `async` function skeletons waiting to be implemented:
- `listCourses(req, res)` — Get all courses
- `getCourse(req, res)` — Get one course by ID
- `createCourse(req, res)` — Create a new course
- `updateCourse(req, res)` — Update an existing course
- `deleteCourse(req, res)` — Delete a course

---

## 3. `course.routes.js` — Route Placeholders

Contains commented-out route ideas using `requireAuth` for protected actions (`createCourse`, `updateCourse`, `deleteCourse`).

*(Note: When uncommenting and finishing these routes, remember to use `router.post`, `router.put`/`router.patch`, and `router.delete` for creating, updating, and deleting instead of `router.get`, and add `export default router;`.)*
# 04 — `backend/src/features/courses/` (Courses Feature)

This folder is a **starter skeleton** for the Courses feature (creating, viewing, updating, and deleting courses). It is currently a work in progress for upcoming lessons/features.

---

## 1. `course.model.js` — Course Blueprint

**Simple Analogy:** Just like `user.model.js` defines what a User looks like, `course.model.js` defines what a **Course** looks like in MongoDB.

### Fields in `courseSchema`:
- **`title`**: `String`, `required: true`, `trim: true` (e.g., `"Node.js Basics"`).
- **`description`**: `String`, `required: true`, `trim: true`.
- **`level`**: `String`, `required: true`, `enum: ["beginner", "intermediate", "advanced"]` (only these 3 words are allowed).
- **`instructor`**: `String`, `default: "ZeroDown Mentor"` (if no instructor is given, MongoDB automatically uses `"ZeroDown Mentor"`).

*(Note: `mongoose.model('Course', courseSchema)` is not exported at the bottom yet — it's ready to be exported when you build the feature.)*

### Example of a Course object matching this schema:
```json
{
  "title": "Zero-Downtime Node.js",
  "description": "Learn how to deploy Express apps with Redis and health checks.",
  "level": "intermediate",
  "instructor": "ZeroDown Mentor"
}
```

---

## 2. `course.controller.js` — Empty Controller Stubs

**Simple Analogy:** These are **empty labeled folders** on a desk — the names are ready, and the code inside will be written next.

Currently exports 5 empty `async` functions:
- `listCourses(req, res)` — Will return all courses
- `getCourse(req, res)` — Will return one course by its ID (`req.params.id`)
- `createCourse(req, res)` — Will create a new course from `req.body`
- `updateCourse(req, res)` — Will update a course by ID
- `deleteCourse(req, res)` — Will delete a course by ID

### Example of how `listCourses` would look once filled in:
```js
export async function listCourses(req, res, next) {
  try {
    const courses = await Course.find();
    return res.status(200).json({ courses });
  } catch (err) {
    next(err);
  }
}
```

---

## 3. `course.routes.js` — Route Placeholders

Contains commented-out route ideas showing which routes are public and which need login (`requireAuth`):
- `listCourses` and `getCourse` -> public (anyone can view courses).
- `createCourse`, `updateCourse`, `deleteCourse` -> protected with `requireAuth` (only logged-in users can modify courses).

### Student Notes (Work in Progress)
When you uncomment these lines to finish the feature:
1. Change the HTTP methods for create/update/delete from `router.get` to `router.post`, `router.put` (or `router.patch`), and `router.delete`.
2. Import the controller functions from `./course.controller.js`.
3. Add `export default router;` at the bottom and mount it in `src/app.js`.

