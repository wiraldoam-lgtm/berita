import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { saveBerita } from "../../services/beritaService.js";

export default function WartawanBeritaForm({ title }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await saveBerita({
      judul: form.get("judul"),
      kategori: form.get("kategori"),
      status: "draft",
      penulis: user?.nama,
      ringkasan: form.get("ringkasan"),
      isi: form.get("isi"),
      gambar: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80"
    });
    navigate("/wartawan/berita-saya");
  }

  return (
    <section className="panel">
      <h1>{title}</h1>
      <form className="form-grid" onSubmit={submit}>
        <label>Judul<input name="judul" required placeholder="Judul liputan" /></label>
        <label>Kategori<select name="kategori" defaultValue="Teknologi"><option>Politik</option><option>Ekonomi</option><option>Teknologi</option><option>Olahraga</option><option>Budaya</option></select></label>
        <label className="wide">Ringkasan<textarea name="ringkasan" rows="3" /></label>
        <label className="wide">Isi Berita<textarea name="isi" rows="9" /></label>
        <button className="btn primary" type="submit">Simpan Draft</button>
      </form>
    </section>
  );
}
