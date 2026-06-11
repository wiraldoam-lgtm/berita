export default function SimpleAdminPage({ title }) {
  return (
    <section className="panel">
      <div className="admin-title">
        <span>Admin</span>
        <h1>{title}</h1>
      </div>
      <p>Modul ini siap dihubungkan dengan tabel Supabase sesuai kebutuhan produksi.</p>
    </section>
  );
}
