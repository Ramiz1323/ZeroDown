import { useEffect } from "react";
import LoginForm from "../components/LoginForm";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthError, login } from "../auth.slice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigate("/courses");
    }
  }, [user, navigate]);

  function handleLogin(credentials) {
    dispatch(login(credentials));
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center">
      <div className="stitch-card w-full rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
            STUDENT ACCESS
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Sign in to ZeroDown
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Continue to your courses and live infrastructure tools.
          </p>
        </div>

        <LoginForm
          onSubmit={handleLogin}
          error={error}
          loading={status === "loading"}
        />

        <div className="mt-6 border-t border-white/[0.08] pt-4 text-center text-xs text-slate-400">
          New Student?{" "}
          <Link
            to="/register"
            className="font-medium text-slate-200 transition-colors hover:text-white"
          >
            Create an account
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
