export const defaultImages = {
  headline:
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80",
  politics:
    "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80",
  business:
    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1000&q=80",
  tech:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
  sports:
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
  culture:
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80"
};

export const sampleCategories = [
  { id: "politik", nama: "Politik", warna: "#d83232" },
  { id: "ekonomi", nama: "Ekonomi", warna: "#0f766e" },
  { id: "teknologi", nama: "Teknologi", warna: "#2563eb" },
  { id: "olahraga", nama: "Olahraga", warna: "#16a34a" },
  { id: "budaya", nama: "Budaya", warna: "#9333ea" }
];

export const sampleNews = [
  {
    id: 1,
    judul: "Transformasi Digital Dorong Layanan Publik Lebih Cepat",
    slug: "transformasi-digital-dorong-layanan-publik-lebih-cepat",
    kategori: "Teknologi",
    status: "published",
    penulis: "Ayu Lestari",
    tanggal: "2026-06-10T09:00:00+08:00",
    gambar: defaultImages.headline,
    ringkasan:
      "Pemerintah daerah mulai menerapkan sistem terpadu untuk mempercepat layanan administrasi warga.",
    isi:
      "Transformasi digital menjadi agenda utama banyak lembaga publik. Integrasi data, loket daring, dan monitoring berbasis analitik membantu warga mendapatkan layanan lebih cepat tanpa proses berulang."
  },
  {
    id: 2,
    judul: "Pasar Modal Menguat Setelah Rilis Data Ekonomi Kuartal Baru",
    slug: "pasar-modal-menguat-setelah-rilis-data-ekonomi-kuartal-baru",
    kategori: "Ekonomi",
    status: "published",
    penulis: "Raka Pratama",
    tanggal: "2026-06-09T14:20:00+08:00",
    gambar: defaultImages.business,
    ringkasan:
      "Investor merespons positif laporan pertumbuhan konsumsi dan aktivitas manufaktur yang stabil.",
    isi:
      "Indeks bergerak positif seiring optimisme pelaku pasar terhadap data ekonomi terbaru. Sektor finansial, teknologi, dan konsumer menjadi pendorong utama perdagangan."
  },
  {
    id: 3,
    judul: "Komunitas Muda Hidupkan Kembali Ruang Seni Kota",
    slug: "komunitas-muda-hidupkan-kembali-ruang-seni-kota",
    kategori: "Budaya",
    status: "draft",
    penulis: "Mira Santoso",
    tanggal: "2026-06-08T18:45:00+08:00",
    gambar: defaultImages.culture,
    ringkasan:
      "Kolaborasi musisi, ilustrator, dan pegiat literasi membuka ruang kreatif baru di pusat kota.",
    isi:
      "Ruang seni independen kembali menarik pengunjung melalui program lokakarya, pameran kecil, dan pertunjukan akhir pekan."
  },
  {
    id: 4,
    judul: "Tim Nasional Siapkan Regenerasi Atlet untuk Turnamen Regional",
    slug: "tim-nasional-siapkan-regenerasi-atlet-untuk-turnamen-regional",
    kategori: "Olahraga",
    status: "published",
    penulis: "Dimas Aditya",
    tanggal: "2026-06-07T07:30:00+08:00",
    gambar: defaultImages.sports,
    ringkasan:
      "Program pemusatan latihan difokuskan pada peningkatan stamina, taktik, dan mental bertanding.",
    isi:
      "Pelatih menilai kombinasi pemain senior dan atlet muda memberi keseimbangan baru untuk menghadapi jadwal kompetisi yang padat."
  }
];
