import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError("");
    if (!form.username || !form.email || !form.password || !form.confirm)
      return setError("All fields are required");
    if (form.password !== form.confirm)
      return setError("Passwords do not match");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
        username: form.username, email: form.email, password: form.password
      });
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark">🔐</span>
          <span>Notekeeper</span>
        </div>
        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">Your notes, encrypted end-to-end</p>
        <form onSubmit={submit}>
          {[["username","Username","text","Your name"],["email","Email","email","you@email.com"],["password","Password","password","Min 6 characters"],["confirm","Confirm Password","password","Re-enter password"]].map(([name,label,type,placeholder]) => (
            <div className="form-field" key={name}>
              <label htmlFor={name}>{label}</label>
              <input id={name} name={name} type={type} className="input" value={form[name]} onChange={change} placeholder={placeholder} />
            </div>
          ))}
          {error && <p className="error-text" style={{ marginBottom: "1rem" }}>{error}</p>}
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}