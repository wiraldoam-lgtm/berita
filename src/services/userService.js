import { supabase } from "./supabase.js";

export async function getUsers() {
  if (supabase) {
    const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data;
  }

  return [
    { id: 1, nama: "Admin Portal", email: "admin@news.test", role: "admin", status: "aktif" },
    { id: 2, nama: "Ayu Lestari", email: "wartawan@news.test", role: "wartawan", status: "aktif" },
    { id: 3, nama: "Pembaca Setia", email: "user@news.test", role: "pembaca", status: "aktif" }
  ];
}
