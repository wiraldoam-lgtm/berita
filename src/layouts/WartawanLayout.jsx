import { Outlet } from "react-router-dom";
import WartawanNavbar from "../components/wartawan/WartawanNavbar.jsx";
import WartawanSidebar from "../components/wartawan/WartawanSidebar.jsx";

export default function WartawanLayout() {
  return (
    <div className="wartawan-layout">
      <WartawanSidebar />
      <div className="wartawan-main">
        <WartawanNavbar />
        <section className="wartawan-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
