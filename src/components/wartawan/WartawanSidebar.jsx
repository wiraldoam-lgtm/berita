import { LayoutDashboard, MessageSquare, Newspaper, PenSquare, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { to: "/wartawan", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/wartawan/berita-saya", label: "Berita Saya", icon: Newspaper },
  { to: "/wartawan/berita/tambah", label: "Tulis Berita", icon: PenSquare },
  { to: "/wartawan/komentar", label: "Komentar", icon: MessageSquare },
  { to: "/wartawan/profile", label: "Profile", icon: UserRound }
];

export default function WartawanSidebar() {
  return (
    <aside className="wartawan-sidebar">
      <h2>Ruang Wartawan</h2>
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
