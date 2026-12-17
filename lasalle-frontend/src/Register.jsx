import { useState } from "react";
import LampLayout from "./LampLayout";

const API_URL = import.meta.env.VITE_API_URL;

export default function Register({ goToLogin }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    nicNumber: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const res = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Registration failed");
      return;
    }
    setMessage("Registration complete. You can now log in.");
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      nicNumber: "",
      password: "",
    });
  };

  return (
    <LampLayout>
      <div className="auth-kicker">Enrollment</div>
      <h2>Register</h2>
      <p className="auth-subtitle">Create your La Salle DB account</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="reg-first">First Name</label>
          <input
            id="reg-first"
            type="text"
            placeholder="First Name"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reg-last">Last Name</label>
          <input
            id="reg-last"
            type="text"
            placeholder="Last Name"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            placeholder="name@lasalle.edu"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reg-nic">NIC Number</label>
          <input
            id="reg-nic"
            type="text"
            placeholder="Enter NIC number"
            value={form.nicNumber}
            onChange={(e) => setForm({ ...form, nicNumber: e.target.value })}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            type="password"
            placeholder="Create password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>
        {error && <div className="auth-error">{error}</div>}
        {message && <div className="auth-success">{message}</div>}
        <button className="auth-btn" type="submit">Register</button>
      </form>

      <div className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={goToLogin}>
          Back to Login
        </button>
      </div>
    </LampLayout>
  );
}