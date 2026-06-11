import NewsCard from "./NewsCard.jsx";

export default function SidebarNews({ title = "Pilihan Editor", items = [] }) {
  return (
    <aside className="sidebar-news">
      <h2>{title}</h2>
      <div>
        {items.slice(0, 4).map((item) => (
          <NewsCard key={item.id} news={item} compact />
        ))}
      </div>
    </aside>
  );
}
