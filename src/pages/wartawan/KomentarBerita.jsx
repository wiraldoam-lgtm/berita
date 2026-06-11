import DataTable from "../../components/admin/DataTable.jsx";
import { useEffect, useState } from "react";
import { getKomentar } from "../../services/komentarService.js";

export default function KomentarBerita() {
  const [data, setData] = useState([]);
  useEffect(() => {
    getKomentar().then(setData);
  }, []);

  return (
    <section className="panel">
      <h1>Komentar Berita</h1>
      <DataTable
        data={data}
        columns={[
          { key: "nama", label: "Nama" },
          { key: "berita", label: "Berita" },
          { key: "isi", label: "Komentar" },
          { key: "status", label: "Status" }
        ]}
      />
    </section>
  );
}
