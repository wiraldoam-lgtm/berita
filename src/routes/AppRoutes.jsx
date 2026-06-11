import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import ClientLayout from "../layouts/ClientLayout.jsx";
import WartawanLayout from "../layouts/WartawanLayout.jsx";
import AdminRoute from "./AdminRoute.jsx";
import PublicRoute from "./PublicRoute.jsx";
import WartawanRoute from "./WartawanRoute.jsx";
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import ForgotPassword from "../pages/auth/ForgotPassword.jsx";
import ResetPassword from "../pages/auth/ResetPassword.jsx";
import Home from "../pages/client/Home.jsx";
import Berita from "../pages/client/Berita.jsx";
import DetailBerita from "../pages/client/DetailBerita.jsx";
import Kategori from "../pages/client/Kategori.jsx";
import TentangKami from "../pages/client/TentangKami.jsx";
import Kontak from "../pages/client/Kontak.jsx";
import CariBerita from "../pages/client/CariBerita.jsx";
import ProfileWartawan from "../pages/client/ProfileWartawan.jsx";
import AdminDashboard from "../pages/admin/Dashboard.jsx";
import ListUser from "../pages/admin/users/ListUser.jsx";
import TambahUser from "../pages/admin/users/TambahUser.jsx";
import EditUser from "../pages/admin/users/EditUser.jsx";
import ListWartawan from "../pages/admin/wartawan/ListWartawan.jsx";
import TambahWartawan from "../pages/admin/wartawan/TambahWartawan.jsx";
import EditWartawan from "../pages/admin/wartawan/EditWartawan.jsx";
import ListBerita from "../pages/admin/berita/ListBerita.jsx";
import TambahBeritaAdmin from "../pages/admin/berita/TambahBerita.jsx";
import EditBeritaAdmin from "../pages/admin/berita/EditBerita.jsx";
import ListKategori from "../pages/admin/kategori/ListKategori.jsx";
import TambahKategori from "../pages/admin/kategori/TambahKategori.jsx";
import EditKategori from "../pages/admin/kategori/EditKategori.jsx";
import Banner from "../pages/admin/banner/Banner.jsx";
import KomentarAdmin from "../pages/admin/komentar/Komentar.jsx";
import KontakAdmin from "../pages/admin/kontak/Kontak.jsx";
import Pesan from "../pages/admin/pesan/Pesan.jsx";
import Statistik from "../pages/admin/statistik/Statistik.jsx";
import Pengaturan from "../pages/admin/pengaturan/Pengaturan.jsx";
import WartawanDashboard from "../pages/wartawan/Dashboard.jsx";
import BeritaSaya from "../pages/wartawan/BeritaSaya.jsx";
import TambahBeritaWartawan from "../pages/wartawan/TambahBerita.jsx";
import EditBeritaWartawan from "../pages/wartawan/EditBerita.jsx";
import KomentarBerita from "../pages/wartawan/KomentarBerita.jsx";
import Profile from "../pages/wartawan/Profile.jsx";
import NotFound from "../components/common/NotFound.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route index element={<Home />} />
        <Route path="berita" element={<Berita />} />
        <Route path="berita/:slug" element={<DetailBerita />} />
        <Route path="kategori/:kategori" element={<Kategori />} />
        <Route path="tentang-kami" element={<TentangKami />} />
        <Route path="kontak" element={<Kontak />} />
        <Route path="cari" element={<CariBerita />} />
        <Route path="wartawan/:nama" element={<ProfileWartawan />} />
      </Route>

      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>
      </Route>

      <Route element={<AdminRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<ListUser />} />
          <Route path="users/tambah" element={<TambahUser />} />
          <Route path="users/:id/edit" element={<EditUser />} />
          <Route path="wartawan" element={<ListWartawan />} />
          <Route path="wartawan/tambah" element={<TambahWartawan />} />
          <Route path="wartawan/:id/edit" element={<EditWartawan />} />
          <Route path="berita" element={<ListBerita />} />
          <Route path="berita/tambah" element={<TambahBeritaAdmin />} />
          <Route path="berita/:id/edit" element={<EditBeritaAdmin />} />
          <Route path="kategori" element={<ListKategori />} />
          <Route path="kategori/tambah" element={<TambahKategori />} />
          <Route path="kategori/:id/edit" element={<EditKategori />} />
          <Route path="banner" element={<Banner />} />
          <Route path="komentar" element={<KomentarAdmin />} />
          <Route path="kontak" element={<KontakAdmin />} />
          <Route path="pesan" element={<Pesan />} />
          <Route path="statistik" element={<Statistik />} />
          <Route path="pengaturan" element={<Pengaturan />} />
        </Route>
      </Route>

      <Route element={<WartawanRoute />}>
        <Route path="wartawan" element={<WartawanLayout />}>
          <Route index element={<WartawanDashboard />} />
          <Route path="berita-saya" element={<BeritaSaya />} />
          <Route path="berita/tambah" element={<TambahBeritaWartawan />} />
          <Route path="berita/:id/edit" element={<EditBeritaWartawan />} />
          <Route path="komentar" element={<KomentarBerita />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
