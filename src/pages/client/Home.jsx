import BreakingNews from "../../components/client/BreakingNews.jsx";
import CategoryMenu from "../../components/client/CategoryMenu.jsx";
import HeroBanner from "../../components/client/HeroBanner.jsx";
import NewsCard from "../../components/client/NewsCard.jsx";
import SidebarNews from "../../components/client/SidebarNews.jsx";
import Loader from "../../components/common/Loader.jsx";
import { useBerita } from "../../hooks/useBerita.js";

export default function Home() {
  const { data, loading } = useBerita({ status: "published" });

  if (loading) return <Loader />;

  const [headline, ...latest] = data;

  return (
    <>
      <HeroBanner news={headline} />
      <div className="container">
        <BreakingNews items={data} />
        <CategoryMenu />
        <section className="content-grid">
          <div>
            <div className="section-heading">
              <span>Update Terbaru</span>
              <h2>Berita Pilihan Redaksi</h2>
            </div>
            <div className="news-grid">
              {latest.map((item) => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>
          </div>
          <SidebarNews items={data} />
        </section>
      </div>
    </>
  );
}
