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
    <section>
      <h2>Register</h2>
      <RegisterForm
        onSubmit={handleRegister}
        error={error}
        loading={status === "loading"}
      />
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  );
};

export default RegisterPage;