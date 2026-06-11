import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";

export default function AdminNavbar() {
  const { user, logout } = useAuth();
  return (
    <header className="admin-navbar">
      <div>
        <span>Panel Administrator</span>
        <strong>{user?.nama}</strong>
      </div>
      <button className="icon-btn" onClick={logout} title="Keluar">
        <UserRound size={18} />
        <LogOut size={18} />
      </button>
    </header>
  );
}
