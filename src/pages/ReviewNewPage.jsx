import { useNavigate } from "react-router-dom";
import ReviewForm from "../components/ReviewForm";
import PageTitle from "../components/PageTitle";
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
      <PageTitle title="새 리뷰 쓰기" />
      <ReviewForm
        onSubmit={handleSubmit}
        submitting={submitting}
        submitError={submitError}
        submitLabel="등록하기"
      />
    </div>
  );
}