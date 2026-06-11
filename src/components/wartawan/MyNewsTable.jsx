import { Link } from "react-router-dom";
import DataTable from "../admin/DataTable.jsx";

export default function MyNewsTable({ data = [] }) {
  return (
    <DataTable
      data={data}
      columns={[
        { key: "judul", label: "Judul" },
        { key: "kategori", label: "Kategori" },
        { key: "status", label: "Status" }
      ]}
      actions={(row) => (
        <Link className="btn small" to={`/wartawan/berita/${row.id}/edit`}>
          Edit
        </Link>
      )}
    />
  );
}
