export default function KategoriForm({ title }) {
  return (
    <section className="panel narrow">
      <h1>{title}</h1>
      <form className="form-grid">
        <label>Nama Kategori<input placeholder="Nama kategori" /></label>
        <label>Warna<input type="color" defaultValue="#d83232" /></label>
        <button className="btn primary" type="button">Simpan</button>
      </form>
    </section>
  );
}
