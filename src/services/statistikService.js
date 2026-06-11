import { supabase } from "./supabase.js";

export async function getStatistik() {
  if (supabase) {
    const [{ count: totalBerita }, { count: totalPembaca }, { count: komentar }, { count: wartawan }] =
      await Promise.all([
        supabase.from("berita").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("komentar").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "wartawan")
      ]);

    return {
      totalBerita: totalBerita || 0,
      totalPembaca: totalPembaca || 0,
      komentar: komentar || 0,
      wartawan: wartawan || 0
    };
  }

  return {
    totalBerita: 128,
    totalPembaca: 24580,
    komentar: 342,
    wartawan: 12
  };
}
