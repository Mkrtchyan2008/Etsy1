import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { postJson, setToken } from "../api";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill in email and password.");
      return;
    }
    try {
      setLoading(true);
      const res = await postJson("/api/auth/login", { email: form.email, password: form.password });
      setToken(res.token);
      nav("/UserHome", { replace: true }); // Login-ից հետո տեղափոխվում ենք UserHome
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Log in</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <label>Email
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        </label>
        <label>Password
          <div className="password">
            <input name="password" type={show ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="••••••••" />
            <button type="button" onClick={() => setShow(s => !s)} className="ghost">{show ? "Hide" : "Show"}</button>
          </div>
        </label>
        <button className="btn" disabled={loading}>{loading ? "Signing in…" : "Log in"}</button>
      </form>
      <div className="muted">
        Չունե՞ս հաշիվ։ <Link to="/Registry">Գրանցվել</Link>
      </div>
    </div>
  );
}
