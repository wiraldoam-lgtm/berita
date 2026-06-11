import { BarChart3, Image, LayoutDashboard, MessageSquare, Newspaper, Settings, Tags, UsersRound } from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/berita", label: "Berita", icon: Newspaper },
  { to: "/admin/kategori", label: "Kategori", icon: Tags },
  { to: "/admin/users", label: "Users", icon: UsersRound },
  { to: "/admin/wartawan", label: "Wartawan", icon: UsersRound },
  { to: "/admin/banner", label: "Banner", icon: Image },
  { to: "/admin/komentar", label: "Komentar", icon: MessageSquare },
  { to: "/admin/statistik", label: "Statistik", icon: BarChart3 },
  { to: "/admin/pengaturan", label: "Pengaturan", icon: Settings }
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>Admin News</h2>
      <nav>
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.end}>
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
