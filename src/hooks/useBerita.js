import { useEffect, useState } from "react";
import { getBerita } from "../services/beritaService.js";

export function useBerita(filters = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getBerita(filters).then((items) => {
      if (active) {
        setData(items);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [filters.query, filters.kategori, filters.status]);

  return { data, loading };
}
