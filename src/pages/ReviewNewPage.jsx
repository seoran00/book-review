import { useNavigate } from "react-router-dom";
import ReviewForm from "../components/ReviewForm";
import useCreateReview from "../hooks/useCreateReview";

export default function ReviewNewPage() {
  const navigate = useNavigate();
  const { createReview, submitting, submitError } = useCreateReview();

  async function handleSubmit(values) {
    const created = await createReview(values);
    if (created) {
      navigate(`/reviews/${created.id}`);
    }
  }

  return (
    <div>
      <h1>새 리뷰 쓰기</h1>
      <ReviewForm
        onSubmit={handleSubmit}
        submitting={submitting}
        submitError={submitError}
        submitLabel="등록하기"
      />
    </div>
  );
}