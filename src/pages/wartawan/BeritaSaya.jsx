import { Link } from "react-router-dom";
import MyNewsTable from "../../components/wartawan/MyNewsTable.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useBerita } from "../../hooks/useBerita.js";

export default function BeritaSaya() {
  const { user } = useAuth();
  const { data } = useBerita();
  const mine = data.filter((item) => item.penulis === user?.nama);

  return (
    <section className="panel">
      <div className="toolbar">
        <h1>Berita Saya</h1>
        <Link className="btn primary" to="/wartawan/berita/tambah">Tulis Berita</Link>
      </div>
      <MyNewsTable data={mine.length ? mine : data.slice(0, 3)} />
    </section>
  );
}
