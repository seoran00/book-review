
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function useUpdateReview() {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function updateReview(id, values) {
    setSubmitting(true);
    setSubmitError(null);

    const { data, error } = await supabase
      .from("reviews")
      .update(values)
      .eq("id", id)
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      setSubmitError(error.message);
      return null;
    }

    return data;
  }

  return { updateReview, submitting, submitError };
}
