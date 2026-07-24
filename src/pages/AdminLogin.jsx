import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../data/authStore";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = loginAdmin(username, password);
    if (success) {
      navigate("/admin-dashboard");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <main className="flex-grow w-full flex items-center justify-center px-gutter py-2xl">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-surface p-xl rounded-xl border border-outline-variant shadow-sm space-y-lg"
      >
        <div>
          <h1 className="text-headline-lg font-headline-lg text-on-surface">Admin Login</h1>
          <p className="text-body-md text-on-surface-variant mt-xs">
            Sign in to manage reported issues.
          </p>
        </div>

        {error && (
          <div className="bg-error-container text-on-error-container text-body-md px-md py-sm rounded-lg">
            {error}
          </div>
        )}

        <div className="space-y-xs">
          <label className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary outline-none transition-all font-body-md"
            autoComplete="username"
          />
        </div>

        <div className="space-y-xs">
          <label className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary outline-none transition-all font-body-md"
            autoComplete="current-password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-on-primary py-md rounded-lg font-bold text-body-lg hover:opacity-90 active:scale-95 transition-all shadow-md"
        >
          Log In
        </button>
      </form>
    </main>
  );
}