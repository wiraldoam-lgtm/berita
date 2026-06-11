import { useNavigate } from "react-router-dom";
import { saveBerita } from "../../../services/beritaService.js";

export default function BeritaForm({ title }) {
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await saveBerita({
      judul: form.get("judul"),
      kategori: form.get("kategori"),
      status: form.get("status"),
      penulis: form.get("penulis"),
      ringkasan: form.get("ringkasan"),
      isi: form.get("isi"),
      gambar: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1000&q=80"
    });
    navigate("/admin/berita");
  }

  return (
    <section className="panel">
      <h1>{title}</h1>
      <form className="form-grid" onSubmit={submit}>
        <label>Judul<input name="judul" required placeholder="Judul berita" /></label>
        <label>Kategori<select name="kategori" defaultValue="Teknologi"><option>Politik</option><option>Ekonomi</option><option>Teknologi</option><option>Olahraga</option><option>Budaya</option></select></label>
        <label>Status<select name="status" defaultValue="draft"><option>draft</option><option>published</option></select></label>
        <label>Penulis<input name="penulis" defaultValue="Admin Portal" /></label>
        <label className="wide">Ringkasan<textarea name="ringkasan" rows="3" /></label>
        <label className="wide">Isi Berita<textarea name="isi" rows="8" /></label>
        <button className="btn primary" type="submit">Simpan Berita</button>
      </form>
    </section>
  );
}
