import ModulePanel from "../ModulePanel.jsx";

const banners = [
  { id: 1, judul: "Headline Utama", posisi: "Hero", status: "Aktif" },
  { id: 2, judul: "Program Redaksi", posisi: "Sidebar", status: "Terjadwal" }
];

export default function Banner() {
  return (
    <ModulePanel
      title="Manajemen Banner"
      description="Kelola banner hero, promosi redaksi, dan slot visual yang tampil di portal berita."
      columns={[
        { key: "judul", label: "Judul" },
        { key: "posisi", label: "Posisi" },
        { key: "status", label: "Status" }
      ]}
      data={banners}
    />
  );
}
