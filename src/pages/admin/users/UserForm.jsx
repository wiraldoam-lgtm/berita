export default function UserForm({ title }) {
  return (
    <section className="panel narrow">
      <h1>{title}</h1>
      <form className="form-grid">
        <label>Nama<input placeholder="Nama user" /></label>
        <label>Email<input type="email" placeholder="email@domain.com" /></label>
        <label>Role<select defaultValue="pembaca"><option>admin</option><option>wartawan</option><option>pembaca</option></select></label>
        <label>Status<select defaultValue="aktif"><option>aktif</option><option>nonaktif</option></select></label>
        <button className="btn primary" type="button">Simpan</button>
      </form>
    </section>
  );
}
