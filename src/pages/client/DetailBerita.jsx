import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SidebarNews from "../../components/client/SidebarNews.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getBerita, getBeritaBySlug } from "../../services/beritaService.js";
import { formatDate } from "../../utils/formatter.js";

export default function DetailBerita() {
  const { slug } = useParams();
  const [news, setNews] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getBeritaBySlug(slug), getBerita({ status: "published" })]).then(([item, items]) => {
      setNews(item);
      setRelated(items.filter((row) => row.slug !== slug));
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <Loader />;
  if (!news) {
    return (
      <section className="empty-state">
        <h1>Berita tidak ditemukan</h1>
        <Link className="btn primary" to="/berita">
          Lihat Berita Lain
        </Link>
      </section>
    );
  }

  return (
    <section className="container article-layout">
      <article className="article-detail">
        <span className="badge">{news.kategori}</span>
        <h1>{news.judul}</h1>
        <p className="article-meta">
          {news.penulis} · {formatDate(news.tanggal)}
        </p>
        <img src={news.gambar} alt={news.judul} />
        <p className="lead">{news.ringkasan}</p>
        <p>{news.isi}</p>
        <p>
          Redaksi NewsWire Nusantara menyajikan konteks tambahan dan pembaruan lanjutan saat informasi baru tersedia.
        </p>
      </article>
      <SidebarNews title="Berita Terkait" items={related} />
    </section>
  );
}
