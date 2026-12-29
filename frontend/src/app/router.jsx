import { Routes, Route } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import CoursesPage from "../features/courses/pages/CoursesPage";
import CourseDetailPage from "../features/courses/pages/CourseDetailPage";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<h1>Welcome to ZeroDown</h1>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:id" element={<CourseDetailPage />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}
