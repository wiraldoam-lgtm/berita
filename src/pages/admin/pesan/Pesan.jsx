import ModulePanel from "../ModulePanel.jsx";

const pesan = [
  { id: 1, kanal: "Email Redaksi", jumlah: 12, prioritas: "Tinggi" },
  { id: 2, kanal: "WhatsApp Tipline", jumlah: 7, prioritas: "Normal" }
];

export default function Pesan() {
  return (
    <ModulePanel
      title="Kotak Pesan"
      description="Konsol ringkas untuk mengelompokkan masukan, agenda liputan, dan pesan internal."
      columns={[
        { key: "kanal", label: "Kanal" },
        { key: "jumlah", label: "Jumlah" },
        { key: "prioritas", label: "Prioritas" }
      ]}
      data={pesan}
    />
  );
}
