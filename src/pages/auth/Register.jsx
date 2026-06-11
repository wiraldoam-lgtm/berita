import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function Register() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    await register({ nama, email, password });
    navigate("/");
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Daftar</h1>
      <label>Nama<input value={nama} onChange={(event) => setNama(event.target.value)} /></label>
      <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button className="btn primary" type="submit">Buat Akun</button>
      <Link to="/login">Sudah punya akun?</Link>
    </form>
  );
}
