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
