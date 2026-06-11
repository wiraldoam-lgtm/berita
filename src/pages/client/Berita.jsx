import { useState } from "react";
import NewsCard from "../../components/client/NewsCard.jsx";
import SearchBar from "../../components/common/SearchBar.jsx";
import { useBerita } from "../../hooks/useBerita.js";

export default function Berita() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const { data } = useBerita({ query: activeQuery, status: "published" });

  return (
    <section className="container page-section">
      <div className="section-heading">
        <span>Arsip</span>
        <h1>Semua Berita</h1>
      </div>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={(event) => {
          event.preventDefault();
          setActiveQuery(query);
        }}
      />
      <div className="news-grid">
        {data.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </section>
  );
}
