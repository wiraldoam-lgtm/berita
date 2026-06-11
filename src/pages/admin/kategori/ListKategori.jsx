import { Link } from "react-router-dom";
import DataTable from "../../../components/admin/DataTable.jsx";
import { useKategori } from "../../../hooks/useKategori.js";

export default function ListKategori() {
  const data = useKategori();
  return (
    <section className="panel">
      <div className="toolbar">
        <h1>Data Kategori</h1>
        <Link className="btn primary" to="/admin/kategori/tambah">Tambah Kategori</Link>
      </div>
      <DataTable
        data={data}
        columns={[
          { key: "nama", label: "Nama" },
          { key: "warna", label: "Warna" }
        ]}
        actions={(row) => <Link className="btn small" to={`/admin/kategori/${row.id}/edit`}>Edit</Link>}
      />
    </section>
  );
}
