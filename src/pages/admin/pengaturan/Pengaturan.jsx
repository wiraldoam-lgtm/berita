import ModulePanel from "../ModulePanel.jsx";

const pengaturan = [
  { id: 1, item: "Nama portal", nilai: "NewsWire Nusantara", status: "Aktif" },
  { id: 2, item: "Moderasi komentar", nilai: "Manual", status: "Aktif" }
];

export default function Pengaturan() {
  return (
    <ModulePanel
      title="Pengaturan Website"
      description="Atur identitas portal, preferensi moderasi, dan konfigurasi dasar aplikasi berita."
      columns={[
        { key: "item", label: "Item" },
        { key: "nilai", label: "Nilai" },
        { key: "status", label: "Status" }
      ]}
      data={pengaturan}
    />
  );
}
