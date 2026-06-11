import { BarChart3, MessageSquare, Newspaper, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import DashboardCard from "../../components/admin/DashboardCard.jsx";
import DataTable from "../../components/admin/DataTable.jsx";
import { getBerita } from "../../services/beritaService.js";
import { getStatistik } from "../../services/statistikService.js";
import { formatNumber } from "../../utils/formatter.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [news, setNews] = useState([]);

  useEffect(() => {
    getStatistik().then(setStats);
    getBerita().then(setNews);
  }, []);

  return (
    <>
      <div className="admin-title">
        <span>Ringkasan Sistem</span>
        <h1>Dashboard</h1>
      </div>
      <div className="dashboard-grid">
        <DashboardCard title="Total Berita" value={formatNumber(stats?.totalBerita)} icon={Newspaper} />
        <DashboardCard title="Pembaca" value={formatNumber(stats?.totalPembaca)} icon={BarChart3} tone="green" />
        <DashboardCard title="Komentar" value={formatNumber(stats?.komentar)} icon={MessageSquare} tone="blue" />
        <DashboardCard title="Wartawan" value={formatNumber(stats?.wartawan)} icon={UsersRound} tone="purple" />
      </div>
      <section className="panel">
        <h2>Berita Terbaru</h2>
        <DataTable
          data={news}
          columns={[
            { key: "judul", label: "Judul" },
            { key: "kategori", label: "Kategori" },
            { key: "status", label: "Status" },
            { key: "penulis", label: "Penulis" }
          ]}
        />
      </section>
    </>
  );
}
