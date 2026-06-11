import { NavLink } from "react-router-dom";
import { useKategori } from "../../hooks/useKategori.js";

export default function CategoryMenu() {
  const categories = useKategori();
  return (
    <div className="category-menu">
      {categories.map((item) => (
        <NavLink key={item.id} to={`/kategori/${item.id}`} style={{ "--accent": item.warna }}>
          {item.nama}
        </NavLink>
      ))}
    </div>
  );
}
