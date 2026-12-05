import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { login, setToken, getToken, errorMessage } from "../api/api.js";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (getToken()) return <Navigate to="/admin/dashboard" replace />;

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await login(form);
      setToken(token);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Could not reach the server"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page admin-login">
      <form className="form" onSubmit={onSubmit}>
        <h1>Admin login</h1>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="username" required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={onChange} autoComplete="current-password" required />
        </div>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
        <Link to="/">Back to portfolio</Link>
      </form>
    </div>
  );
}