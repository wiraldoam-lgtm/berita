import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <form className="auth-form">
      <h1>Lupa Password</h1>
      <p>Masukkan email untuk menerima tautan reset password.</p>
      <label>Email<input type="email" placeholder="email@domain.com" /></label>
      <button className="btn primary" type="button">Kirim Tautan</button>
      <Link to="/login">Kembali ke login</Link>
    </form>
  );
}
