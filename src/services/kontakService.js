import { supabase } from "./supabase.js";

export async function getKontak() {
  if (supabase) {
    const { data, error } = await supabase.from("kontak").select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data;
  }

  return [
    { id: 1, nama: "Sinta", email: "sinta@mail.test", pesan: "Ingin kerja sama liputan.", status: "baru" }
  ];
}
