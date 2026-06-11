import ModulePanel from "../ModulePanel.jsx";

const komentar = [
  { id: 1, pembaca: "Nadia", berita: "Transformasi Digital", status: "Menunggu" },
  { id: 2, pembaca: "Bagas", berita: "Pasar Modal Menguat", status: "Disetujui" }
];

export default function Komentar() {
  return (
    <ModulePanel
      title="Moderasi Komentar"
      description="Tinjau komentar pembaca sebelum ditampilkan untuk menjaga kualitas diskusi publik."
      columns={[
        { key: "pembaca", label: "Pembaca" },
        { key: "berita", label: "Berita" },
        { key: "status", label: "Status" }
      ]}
      data={komentar}
    />
  );
}
