import { sampleCategories } from "../assets/default/news.js";
import { supabase } from "./supabase.js";
import { createSlug } from "../utils/slug.js";

let kategoriStore = [...sampleCategories];

export async function getKategori() {
  if (supabase) {
    const { data, error } = await supabase.from("kategori").select("*").order("nama");
    if (error) throw new Error(error.message);
    return data;
  }

  return kategoriStore;
}

export async function saveKategori(payload) {
  if (supabase) {
    const item = {
      nama: payload.nama,
      slug: payload.slug || createSlug(payload.nama),
      warna: payload.warna || "#d83232",
      deskripsi: payload.deskripsi || null,
      is_active: payload.is_active ?? true
    };

    const request = payload.id
      ? supabase.from("kategori").update(item).eq("id", payload.id).select("*").single()
      : supabase.from("kategori").insert(item).select("*").single();

    const { data, error } = await request;
    if (error) throw new Error(error.message);
    return data;
  }

  if (payload.id) {
    kategoriStore = kategoriStore.map((item) => (item.id === payload.id ? { ...item, ...payload } : item));
    return payload;
  }
  const item = { ...payload, id: payload.nama.toLowerCase().replace(/\s+/g, "-") };
  kategoriStore.push(item);
  return item;
}
