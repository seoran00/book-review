
import { useNavigate, useParams } from "react-router-dom";
import ReviewForm from "../components/ReviewForm";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import useReviewDetail from "../hooks/useReviewDetail";
import useUpdateReview from "../hooks/useUpdateReview";

export default function ReviewEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    review,
    loading,
    error,
    refetch,
  } = useReviewDetail(id);

  const {
    updateReview,
    submitting,
    submitError,
  } = useUpdateReview();

  async function handleSubmit(values) {
    const updated = await updateReview(id, values);

    if (updated) {
      navigate(`/reviews/${updated.id}`);
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!review) return <EmptyState message="리뷰를 찾을 수 없습니다." />;

  return (
    <div>
      <h1>리뷰 수정하기</h1>
      <ReviewForm
        initialValues={review}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitError={submitError}
        submitLabel="수정하기"
      />
    </div>
  );
}
