import { MessageSquare, Newspaper, PenSquare } from "lucide-react";
import DashboardCard from "../../components/admin/DashboardCard.jsx";
import MyNewsTable from "../../components/wartawan/MyNewsTable.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useBerita } from "../../hooks/useBerita.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { data } = useBerita();
  const mine = data.filter((item) => item.penulis === user?.nama);

  return (
    <>
      <div className="admin-title">
        <span>Ruang Redaksi</span>
        <h1>Dashboard Wartawan</h1>
      </div>
      <div className="dashboard-grid">
        <DashboardCard title="Berita Saya" value={mine.length} icon={Newspaper} tone="blue" />
        <DashboardCard title="Draft" value={mine.filter((item) => item.status === "draft").length} icon={PenSquare} tone="purple" />
        <DashboardCard title="Komentar" value="18" icon={MessageSquare} tone="green" />
      </div>
      <section className="panel">
        <h2>Naskah Terbaru</h2>
        <MyNewsTable data={mine.length ? mine : data.slice(0, 3)} />
      </section>
    </>
  );
}
