import { useState } from "react";
import { ProgressButton } from "../../../shared/ui/LiquidPrimitives";

const LoginForm = ({ onSubmit, error, loading }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="login-email"
          className="block text-xs font-medium text-slate-300"
        >
          Email
        </label>
        <input
          type="email"
          id="login-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="student@zerodown.dev"
          className="stitch-input w-full rounded-md px-3 py-2.5 text-xs placeholder:text-slate-500"
        />
      </div>
      <div className="space-y-1.5">
        <label
          htmlFor="login-password"
          className="block text-xs font-medium text-slate-300"
        >
          Password
        </label>
        <input
          type="password"
          id="login-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="stitch-input w-full rounded-md px-3 py-2.5 text-xs placeholder:text-slate-500"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-rose-500/30 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-300"
        >
          {error}
        </p>
      )}

      <ProgressButton
        type="submit"
        loading={loading}
        loadingText="Logging in..."
        className="w-full rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-[#0d1016] hover:bg-slate-200"
      >
        Login
      </ProgressButton>
    </form>
  );
};

export default LoginForm;
