import { Outlet } from "react-router-dom";
import Navbar from "../components/client/Navbar.jsx";
import Footer from "../components/client/Footer.jsx";

export default function ClientLayout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
