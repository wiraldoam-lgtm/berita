import { supabase } from "./supabase.js";

export async function getKomentar() {
  if (supabase) {
    const { data, error } = await supabase
      .from("komentar")
      .select("*, berita(judul)")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data.map((item) => ({
      ...item,
      berita: item.berita?.judul || "-"
    }));
  }

  return [
    { id: 1, nama: "Nadia", berita: "Transformasi Digital", isi: "Ulasannya jelas.", status: "disetujui" },
    { id: 2, nama: "Bima", berita: "Pasar Modal", isi: "Butuh grafik tambahan.", status: "menunggu" }
  ];
}
