import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatter.js";

export default function HeroBanner({ news }) {
  if (!news) return null;

  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,12,22,.88), rgba(7,12,22,.3)), url(${news.gambar})` }}>
      <div className="hero-content">
        <span className="badge">{news.kategori}</span>
        <h1>{news.judul}</h1>
        <p>{news.ringkasan}</p>
        <div className="hero-meta">
          <span>{news.penulis}</span>
          <span>{formatDate(news.tanggal)}</span>
        </div>
        <Link className="btn primary" to={`/berita/${news.slug}`}>
          Baca Selengkapnya
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
