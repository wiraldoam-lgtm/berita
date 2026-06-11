import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatter.js";

export default function NewsCard({ news, compact = false }) {
  return (
    <article className={compact ? "news-card compact" : "news-card"}>
      <Link to={`/berita/${news.slug}`} className="news-image">
        <img src={news.gambar} alt={news.judul} />
      </Link>
      <div className="news-body">
        <span className="category-label">{news.kategori}</span>
        <h3>
          <Link to={`/berita/${news.slug}`}>{news.judul}</Link>
        </h3>
        {!compact && <p>{news.ringkasan}</p>}
        <small>
          {news.penulis} · {formatDate(news.tanggal)}
        </small>
      </div>
    </article>
  );
}
