import { Link } from "react-router-dom";
import DataTable from "../../../components/admin/DataTable.jsx";
import { useBerita } from "../../../hooks/useBerita.js";

export default function ListBerita() {
  const { data } = useBerita();
  return (
    <section className="panel">
      <div className="toolbar">
        <h1>Data Berita</h1>
        <Link className="btn primary" to="/admin/berita/tambah">Tambah Berita</Link>
      </div>
      <DataTable
        data={data}
        columns={[
          { key: "judul", label: "Judul" },
          { key: "kategori", label: "Kategori" },
          { key: "status", label: "Status" },
          { key: "penulis", label: "Penulis" }
        ]}
        actions={(row) => <Link className="btn small" to={`/admin/berita/${row.id}/edit`}>Edit</Link>}
      />
    </section>
  );
}
