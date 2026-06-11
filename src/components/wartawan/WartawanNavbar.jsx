import { LogOut, PenLine } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";

export default function WartawanNavbar() {
  const { user, logout } = useAuth();
  return (
    <header className="wartawan-navbar">
      <div>
        <span>Halo, {user?.nama}</span>
        <strong>Siap menulis berita hari ini?</strong>
      </div>
      <button className="btn ghost" onClick={logout}>
        <PenLine size={16} />
        <LogOut size={16} />
        Keluar
      </button>
    </header>
  );
}
