import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function useCreateReview() {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function createReview(values) {
    setSubmitting(true);
    setSubmitError(null);

    const { data, error } = await supabase
      .from("reviews")
      .insert(values)
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      setSubmitError(error.message);
      return null;
    }
    return data;
  }

  return { createReview, submitting, submitError };
}