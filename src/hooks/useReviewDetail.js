import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function useReviewDetail(id) {
  const [review, setReview] = useState(null);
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
        .eq("id", id)
        .maybeSingle();

      if (ignore) return;
      if (error) setError(error.message);
      else setReview(data);
      setLoading(false);
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

  const refetch = () => setReloadKey((k) => k + 1);

  return { review, loading, error, refetch };
}