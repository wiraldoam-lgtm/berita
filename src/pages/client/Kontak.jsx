export default function Kontak() {
  return (
    <section className="container contact-page">
      <div>
        <span className="badge">Kontak</span>
        <h1>Hubungi Redaksi</h1>
        <p>Kirim masukan, kerja sama liputan, atau laporan koreksi melalui formulir ini.</p>
      </div>
      <form className="form-card">
        <label>Nama<input placeholder="Nama lengkap" /></label>
        <label>Email<input type="email" placeholder="email@domain.com" /></label>
        <label>Pesan<textarea rows="5" placeholder="Tulis pesan..." /></label>
        <button className="btn primary" type="button">Kirim Pesan</button>
      </form>
    </section>
  );
}
