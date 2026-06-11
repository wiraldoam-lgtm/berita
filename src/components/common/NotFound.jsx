import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty-state">
      <h1>404</h1>
      <p>Halaman yang kamu cari tidak tersedia.</p>
      <Link className="btn primary" to="/">
        Kembali ke Beranda
      </Link>
    </section>
  );
}
