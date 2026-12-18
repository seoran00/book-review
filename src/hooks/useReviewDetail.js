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
      setError(null);

      // 숫자가 아닌 id(예: abc)는 요청하지 않고 "없음"으로 처리
      if (!/^\d+$/.test(String(id))) {
        setReview(null);
        setLoading(false);
        return;
      }

      setLoading(true);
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