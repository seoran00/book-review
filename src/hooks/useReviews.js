import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (ignore) return;
      if (error) setError(error.message);
      else setReviews(data);
      setLoading(false);
    }

    load();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const refetch = () => setReloadKey((k) => k + 1);

  return { reviews, loading, error, refetch };
}