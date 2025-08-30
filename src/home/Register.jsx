import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { postJson, setToken } from "../api";

function Registry() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await postJson("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setToken(res.token);
      navigate("/UserHome", { replace: true });
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Create your account</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <label>Name
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
          />
        </label>
        <label>Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>
        <label>Password
          <div className="password">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(s => !s)}
              className="ghost"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>
        <label>Confirm password
          <input
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
          />
        </label>
        <button className="btn" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
      <div className="muted">
        Already have an account? <Link to="/Login">Log in</Link>
      </div>
    </div>
  );
}

export default Registry;
