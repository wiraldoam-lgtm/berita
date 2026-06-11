export default function WartawanForm({ title }) {
  return (
    <section className="panel narrow">
      <h1>{title}</h1>
      <form className="form-grid">
        <label>Nama<input placeholder="Nama wartawan" /></label>
        <label>Email<input type="email" placeholder="email@domain.com" /></label>
        <label>Spesialisasi<input placeholder="Politik, Ekonomi, Teknologi" /></label>
        <button className="btn primary" type="button">Simpan</button>
      </form>
    </section>
  );
}
