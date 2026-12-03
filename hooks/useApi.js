import { useCallback, useEffect, useState } from "react";
import { API_URL } from "../config/api";

/**
 * Hook genérico: hace GET a la API simulada (json-server) y devuelve
 * { data, loading, error, reload }.
 */
const useApi = (path) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`${API_URL}${path}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
      setData(await response.json());
    } catch (e) {
      setError(e.name === "AbortError" ? "La API tardó demasiado en responder" : e.message);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
};

export default useApi;
