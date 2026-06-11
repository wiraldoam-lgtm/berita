import { useEffect, useState } from "react";
import { getKategori } from "../services/kategoriService.js";

export function useKategori() {
  const [kategori, setKategori] = useState([]);

  useEffect(() => {
    getKategori().then(setKategori);
  }, []);

  return kategori;
}
