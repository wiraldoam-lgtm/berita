import { supabase } from "./supabase.js";

const users = [
  { id: 1, nama: "Admin Portal", email: "admin@news.test", role: "admin" },
  { id: 2, nama: "Ayu Lestari", email: "wartawan@news.test", role: "wartawan" },
  { id: 3, nama: "Pembaca Setia", email: "user@news.test", role: "pembaca" }
];

export async function login(email, password) {
  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single();

    if (profileError) throw new Error(profileError.message);
    localStorage.setItem("news_user", JSON.stringify(profile));
    return profile;
  }

  const user = users.find((item) => item.email === email);
  if (!user || !password) {
    throw new Error("Email atau password tidak valid.");
  }
  localStorage.setItem("news_user", JSON.stringify(user));
  return user;
}

export async function register(payload) {
  if (supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          nama: payload.nama,
          role: "pembaca"
        }
      }
    });
    if (error) throw new Error(error.message);

    const profile = {
      id: data.user?.id,
      nama: payload.nama,
      email: payload.email,
      role: "pembaca",
      status: "aktif"
    };
    localStorage.setItem("news_user", JSON.stringify(profile));
    return profile;
  }

  const user = { id: Date.now(), role: "pembaca", ...payload };
  localStorage.setItem("news_user", JSON.stringify(user));
  return user;
}

export async function logout() {
  if (supabase) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem("news_user");
}

export function getCurrentUser() {
  const raw = localStorage.getItem("news_user");
  return raw ? JSON.parse(raw) : null;
}
