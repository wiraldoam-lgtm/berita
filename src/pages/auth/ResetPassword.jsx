import { Link } from "react-router-dom";

export default function ResetPassword() {
  return (
    <form className="auth-form">
      <h1>Reset Password</h1>
      <label>Password Baru<input type="password" /></label>
      <label>Konfirmasi Password<input type="password" /></label>
      <button className="btn primary" type="button">Simpan Password</button>
      <Link to="/login">Login</Link>
    </form>
  );
}
