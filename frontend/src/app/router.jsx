import { Link, Route, Routes } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import CoursesPage from "../features/courses/pages/CoursesPage";
import CourseDetailPage from "../features/courses/pages/CourseDetailPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import NotificationsPage from "../features/notifications/pages/NotificationsPage";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:id" element={<CourseDetailPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route
        path="*"
        element={
          <section className="mx-auto flex min-h-[65vh] max-w-md items-center justify-center">
            <div className="stitch-card w-full rounded-2xl p-7 sm:p-8">
              <p className="font-mono text-[11px] font-medium tracking-widest text-slate-400 uppercase">
                ERROR 404
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
                Page not found
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                The route you requested does not exist on this console.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#0d1016] transition-colors hover:bg-slate-200"
              >
                Return to Inspector
              </Link>
            </div>
          </section>
        }
      />
    </Routes>
  );
}
