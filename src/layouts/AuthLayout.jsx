import { Newspaper } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="auth-layout">
      <section className="auth-panel">
        <Link to="/" className="brand auth-brand">
          <Newspaper size={28} />
          <span>NewsWire Nusantara</span>
        </Link>
        <Outlet />
      </section>
    </main>
  );
}
