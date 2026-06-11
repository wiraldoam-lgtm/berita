import ModulePanel from "../ModulePanel.jsx";

const statistik = [
  { id: 1, metrik: "Pembaca hari ini", nilai: "18.420", tren: "+12%" },
  { id: 2, metrik: "Berita terbit", nilai: "42", tren: "+6%" }
];

export default function Statistik() {
  return (
    <ModulePanel
      title="Statistik Portal"
      description="Ringkasan performa konten, pembaca, dan aktivitas editorial untuk keputusan redaksi."
      columns={[
        { key: "metrik", label: "Metrik" },
        { key: "nilai", label: "Nilai" },
        { key: "tren", label: "Tren" }
      ]}
      data={statistik}
    />
  );
}
