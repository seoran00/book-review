
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function useDeleteReview() {
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  async function deleteReview(id) {
    setDeleting(true);
    setDeleteError(null);

    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id);

    setDeleting(false);

    if (error) {
      setDeleteError(error.message);
      return false;
    }

    return true;
  }

  return { deleteReview, deleting, deleteError };
}
