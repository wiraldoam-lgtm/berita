import { useSearchParams } from "react-router-dom";
import NewsCard from "../../components/client/NewsCard.jsx";
import { useBerita } from "../../hooks/useBerita.js";

export default function CariBerita() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const { data } = useBerita({ query, status: "published" });

  return (
    <section className="container page-section">
      <div className="section-heading">
        <span>Hasil Pencarian</span>
        <h1>{query || "Semua berita"}</h1>
      </div>
      <div className="news-grid">
        {data.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </section>
  );
}
