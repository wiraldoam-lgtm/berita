import { Facebook, Instagram, Mail, Newspaper, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link className="brand" to="/">
          <Newspaper size={26} />
          <span>NewsWire Nusantara</span>
        </Link>
        <p>Portal berita independen dengan fokus pada kecepatan, konteks, dan akurasi.</p>
      </div>
      <div className="footer-links">
        <Link to="/berita">Berita</Link>
        <Link to="/tentang-kami">Tentang Kami</Link>
        <Link to="/kontak">Kontak</Link>
      </div>
      <div className="social-links">
        <Mail size={20} />
        <Facebook size={20} />
        <Twitter size={20} />
        <Instagram size={20} />
      </div>
    </footer>
  );
}
