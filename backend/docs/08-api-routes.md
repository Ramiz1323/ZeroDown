# 08 — Backend API Routes

This page is the route map for the Express API mounted by `src/app.js`. All
endpoints use the `/api` prefix.


## Request flow and route map

```mermaid
flowchart TD
    Client["Client"]
    Middleware["Express app middleware<br/>Helmet · CORS · JSON body · request ID · cookies"]
    Router{"Route group"}
    Auth["requireAuth<br/>Authorization: Bearer &lt;token&gt;"]
    Handler["Feature controller / upload handler"]
    NotFound["404 notFoundHandler"]
    Error["errorHandler"]
    Response["HTTP response"]

    Client --> Middleware --> Router
    Router -->|"/api"| System["System endpoints<br/>GET /health · /readiness · /instance<br/>GET /slow · /test-error"]
    Router -->|"/api/auth"| AuthRoutes["Auth endpoints<br/>POST /register · /login<br/>POST /me · /logout"]
    Router -->|"/api/courses"| CourseRoutes["Course endpoints<br/>GET / · /:id<br/>POST / · PATCH /:id · DELETE /:id"]
    Router -->|"/api/enrollments"| EnrollmentRoutes["Enrollment endpoints<br/>POST / · GET /me"]
    Router -->|"/api/uploads"| UploadRoutes["Upload endpoint<br/>POST / (multipart file)"]

    System --> Handler
    AuthRoutes --> Handler
    CourseRoutes -->|public GET| Handler
    CourseRoutes -->|protected writes| Auth
    EnrollmentRoutes --> Auth
    UploadRoutes --> Auth
    Auth --> Handler
    Handler --> Response
    Router -->|no route match| NotFound --> Response
    Handler -->|passes error to next| Error --> Response
```

`requireAuth` expects a valid bearer JWT in the `Authorization` header. Routes
marked protected in the table pass through this middleware before their
handler. Registration and login also set the `zerodown_token` HTTP-only cookie;
the route guard itself reads the bearer header.

## Endpoint reference

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/instance` | Public | Return instance, port, process ID, uptime, and status. |
| `GET` | `/api/health` | Public | Liveness check. |
| `GET` | `/api/readiness` | Public | Check database and configured Redis readiness. |
| `GET` | `/api/slow?ms=...` | Public | Simulate a delayed response; delay is clamped to 100–30,000 ms. |
| `GET` | `/api/test-error` | Public | Trigger the test error path. |
| `POST` | `/api/auth/register` | Public | Register a user; accepts `name`, `email`, and `password`. |
| `POST` | `/api/auth/login` | Public | Log in with `email` and `password`. |
| `POST` | `/api/auth/me` | Protected | Return the authenticated user's token data. |
| `POST` | `/api/auth/logout` | Protected | Clear the `zerodown_token` cookie. |
| `GET` | `/api/courses` | Public | List courses. |
| `GET` | `/api/courses/:id` | Public | Get one course by ID. |
| `POST` | `/api/courses` | Protected | Create a course. |
| `PATCH` | `/api/courses/:id` | Protected | Update a course. |
| `DELETE` | `/api/courses/:id` | Protected | Delete a course. |
| `POST` | `/api/enrollments` | Protected | Enroll the authenticated user; accepts `courseId`. |
| `GET` | `/api/enrollments/me` | Protected | List the authenticated user's enrollments. |
| `POST` | `/api/uploads` | Protected | Upload one multipart file using field name `file` (maximum 5 MB). |

Any unmatched method/path reaches the 404 handler. Errors passed to Express's
error middleware are handled by the shared error handler.
