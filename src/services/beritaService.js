import { sampleNews } from "../assets/default/news.js";
import { supabase } from "./supabase.js";
import { createSlug } from "../utils/slug.js";

let beritaStore = [...sampleNews];

function mapBerita(row) {
  return {
    id: row.id,
    judul: row.judul,
    slug: row.slug,
    kategori: row.kategori?.nama || row.kategori || "",
    status: row.status,
    penulis: row.profiles?.nama || row.penulis || "Redaksi",
    tanggal: row.published_at || row.created_at,
    gambar: row.gambar,
    ringkasan: row.ringkasan,
    isi: row.isi,
    views: row.views
  };
}

export async function getBerita({ query = "", kategori = "", status = "" } = {}) {
  if (supabase) {
    let request = supabase
      .from("berita")
      .select("*, kategori(nama, slug, warna), profiles(nama, email)")
      .order("created_at", { ascending: false });

    if (status) request = request.eq("status", status);
    if (query) request = request.or(`judul.ilike.%${query}%,ringkasan.ilike.%${query}%`);
    if (kategori) request = request.eq("kategori.slug", kategori.toLowerCase());

    const { data, error } = await request;
    if (error) throw new Error(error.message);
    return data.map(mapBerita);
  }

  const normalized = query.toLowerCase();
  return beritaStore.filter((item) => {
    const matchesQuery =
      !normalized ||
      item.judul.toLowerCase().includes(normalized) ||
      item.ringkasan.toLowerCase().includes(normalized);
    const matchesCategory = !kategori || item.kategori.toLowerCase() === kategori.toLowerCase();
    const matchesStatus = !status || item.status === status;
    return matchesQuery && matchesCategory && matchesStatus;
  });
}

export async function getBeritaBySlug(slug) {
  if (supabase) {
    const { data, error } = await supabase
      .from("berita")
      .select("*, kategori(nama, slug, warna), profiles(nama, email)")
      .eq("slug", slug)
      .single();

    if (error) return null;
    return mapBerita(data);
  }

  return beritaStore.find((item) => item.slug === slug) || null;
}

export async function getBeritaById(id) {
  if (supabase) {
    const { data, error } = await supabase
      .from("berita")
      .select("*, kategori(nama, slug, warna), profiles(nama, email)")
      .eq("id", id)
      .single();

    if (error) return null;
    return mapBerita(data);
  }

  return beritaStore.find((item) => String(item.id) === String(id)) || null;
}

export async function saveBerita(payload) {
  if (supabase) {
    let kategoriId = payload.kategori_id || null;
    if (!kategoriId && payload.kategori) {
      const { data: kategori } = await supabase
        .from("kategori")
        .select("id")
        .or(`nama.eq.${payload.kategori},slug.eq.${createSlug(payload.kategori)}`)
        .single();
      kategoriId = kategori?.id || null;
    }

    const { data: sessionData } = await supabase.auth.getSession();

    const beritaPayload = {
      kategori_id: kategoriId,
      author_id: sessionData.session?.user?.id || null,
      judul: payload.judul,
      slug: payload.slug || createSlug(payload.judul),
      ringkasan: payload.ringkasan,
      isi: payload.isi,
      gambar: payload.gambar,
      status: payload.status || "draft",
      published_at: payload.status === "published" ? new Date().toISOString() : null
    };

    const request = payload.id
      ? supabase.from("berita").update(beritaPayload).eq("id", payload.id).select("*, kategori(nama, slug, warna), profiles(nama, email)").single()
      : supabase.from("berita").insert(beritaPayload).select("*, kategori(nama, slug, warna), profiles(nama, email)").single();

    const { data, error } = await request;
    if (error) throw new Error(error.message);
    return mapBerita(data);
  }

  if (payload.id) {
    beritaStore = beritaStore.map((item) =>
      String(item.id) === String(payload.id)
        ? { ...item, ...payload, slug: payload.slug || createSlug(payload.judul) }
        : item
    );
    return getBeritaById(payload.id);
  }

  const news = {
    ...payload,
    id: Date.now(),
    slug: payload.slug || createSlug(payload.judul),
    tanggal: payload.tanggal || new Date().toISOString(),
    status: payload.status || "draft"
  };
  beritaStore.unshift(news);
  return news;
}

export async function deleteBerita(id) {
  if (supabase) {
    const { error } = await supabase.from("berita").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }

  beritaStore = beritaStore.filter((item) => String(item.id) !== String(id));
  return true;
}
