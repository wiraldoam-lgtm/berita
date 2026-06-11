import { defaultImages } from "../assets/default/news.js";
import { supabase } from "./supabase.js";

export async function getBanners() {
  if (supabase) {
    const { data, error } = await supabase
      .from("banner")
      .select("*")
      .eq("status", "aktif")
      .order("sort_order");

    if (error) throw new Error(error.message);
    return data;
  }

  return [
    {
      id: 1,
      judul: "Ruang Redaksi Digital",
      deskripsi: "Berita cepat, akurat, dan terkurasi dari seluruh Nusantara.",
      gambar: defaultImages.headline
    }
  ];
}
