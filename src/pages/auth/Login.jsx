import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function Login() {
  const [email, setEmail] = useState("admin@news.test");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await login(email, password);
      navigate(user.role === "admin" ? "/admin" : user.role === "wartawan" ? "/wartawan" : "/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Masuk</h1>
      <p>Gunakan admin@news.test, wartawan@news.test, atau user@news.test.</p>
      {error && <div className="alert">{error}</div>}
      <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button className="btn primary" type="submit">Login</button>
      <Link to="/forgot-password">Lupa password?</Link>
      <Link to="/register">Buat akun pembaca</Link>
    </form>
  );
}
