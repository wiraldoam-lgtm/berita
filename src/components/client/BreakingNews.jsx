import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function BreakingNews({ items = [] }) {
  return (
    <div className="breaking-news">
      <strong>
        <Zap size={16} />
        Terkini
      </strong>
      <div className="breaking-track">
        {items.slice(0, 4).map((item) => (
          <Link key={item.id} to={`/berita/${item.slug}`}>
            {item.judul}
          </Link>
        ))}
      </div>
    </div>
  );
}
