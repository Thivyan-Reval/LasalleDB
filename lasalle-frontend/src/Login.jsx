import { useState } from "react";
import LampLayout from "./LampLayout";

const API_URL = import.meta.env.VITE_API_URL;

export default function Login({ onLoginSuccess, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }
    onLoginSuccess(data);
  };

  return (
    <LampLayout>
      <div className="auth-kicker">Your Space</div>
      <h2>Welcome</h2>
      <p className="auth-subtitle">Log in to continue to your account</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="name@lasalle.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="auth-error">{error}</div>}
        <button className="auth-btn" type="submit">Log In</button>
      </form>

      <div className="auth-switch">
        New member?{" "}
        <button type="button" onClick={goToRegister}>
          Register
        </button>
      </div>
    </LampLayout>
  );
}