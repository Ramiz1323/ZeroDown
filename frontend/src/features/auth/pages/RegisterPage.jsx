import { useEffect } from "react";
import RegisterForm from "../components/RegisterForm";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthError, register } from "../auth.slice";

const RegisterPage = () => {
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

  function handleRegister(payload) {
    dispatch(register(payload));
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center">
      <div className="stitch-card w-full rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
            NEW ENROLLMENT
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Create an account
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Register once to access courses and real-time updates.
          </p>
        </div>

        <RegisterForm
          onSubmit={handleRegister}
          error={error}
          loading={status === "loading"}
        />

        <div className="mt-6 border-t border-white/[0.08] pt-4 text-center text-xs text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-slate-200 transition-colors hover:text-white"
          >
            Login
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
