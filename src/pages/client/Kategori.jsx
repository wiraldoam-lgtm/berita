import { useParams } from "react-router-dom";
import NewsCard from "../../components/client/NewsCard.jsx";
import { useBerita } from "../../hooks/useBerita.js";

export default function Kategori() {
  const { kategori } = useParams();
  const { data } = useBerita({ kategori, status: "published" });

  return (
    <section className="container page-section">
      <div className="section-heading">
        <span>Kategori</span>
        <h1>{kategori}</h1>
      </div>
      <div className="news-grid">
        {data.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </section>
  );
}
