import { Link } from "react-router-dom";
import DataTable from "../../../components/admin/DataTable.jsx";

const data = [
  { id: 1, nama: "Ayu Lestari", email: "ayu@news.test", spesialisasi: "Teknologi" },
  { id: 2, nama: "Raka Pratama", email: "raka@news.test", spesialisasi: "Ekonomi" }
];

export default function ListWartawan() {
  return (
    <section className="panel">
      <div className="toolbar">
        <h1>Data Wartawan</h1>
        <Link className="btn primary" to="/admin/wartawan/tambah">Tambah Wartawan</Link>
      </div>
      <DataTable
        data={data}
        columns={[
          { key: "nama", label: "Nama" },
          { key: "email", label: "Email" },
          { key: "spesialisasi", label: "Spesialisasi" }
        ]}
        actions={(row) => <Link className="btn small" to={`/admin/wartawan/${row.id}/edit`}>Edit</Link>}
      />
    </section>
  );
}
