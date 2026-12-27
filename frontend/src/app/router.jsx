import { Link, Routes, Route } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <section>
            <h1>Welcome to ZeroDown</h1>
            <nav aria-label="Main navigation">
              <Link to="/courses">Browse courses</Link>
              {" · "}
              <Link to="/login">Login</Link>
              {" · "}
              <Link to="/register">Create an account</Link>
            </nav>
          </section>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}
