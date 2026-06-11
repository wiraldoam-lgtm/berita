import ModulePanel from "../ModulePanel.jsx";

const kontak = [
  { id: 1, nama: "Sinta Prameswari", subjek: "Kerja sama liputan", status: "Baru" },
  { id: 2, nama: "Arman Yusuf", subjek: "Koreksi berita", status: "Diproses" }
];

export default function Kontak() {
  return (
    <ModulePanel
      title="Pesan Kontak"
      description="Pantau pesan dari pembaca, narasumber, dan mitra redaksi melalui formulir kontak."
      columns={[
        { key: "nama", label: "Nama" },
        { key: "subjek", label: "Subjek" },
        { key: "status", label: "Status" }
      ]}
      data={kontak}
    />
  );
}
