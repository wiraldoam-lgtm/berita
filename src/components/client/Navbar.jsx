import { LogIn, Menu, Newspaper, Search, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const links = [
  { to: "/", label: "Beranda" },
  { to: "/berita", label: "Berita" },
  { to: "/kategori/teknologi", label: "Teknologi" },
  { to: "/tentang-kami", label: "Tentang" },
  { to: "/kontak", label: "Kontak" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function submit(event) {
    event.preventDefault();
    if (query.trim()) navigate(`/cari?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <Newspaper size={30} />
        <span>NewsWire</span>
      </Link>
      <button className="icon-btn mobile-only" onClick={() => setOpen((value) => !value)} aria-label="Buka menu">
        <Menu size={22} />
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <form className="nav-search" onSubmit={submit}>
        <Search size={16} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari" />
      </form>
      {user ? (
        <button className="btn ghost" onClick={logout}>
          <UserRound size={16} />
          Keluar
        </button>
      ) : (
        <Link className="btn primary" to="/login">
          <LogIn size={16} />
          Login
        </Link>
      )}
    </header>
  );
}
