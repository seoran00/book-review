import useReviews from "../hooks/useReviews";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import ReviewList from "../components/ReviewList";

export default function ReviewListPage() {
  const { reviews, loading, error, refetch } = useReviews();

  return (
    <div>
      <h1>리뷰 목록</h1>
      {loading && <Loading />}
      {error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && reviews.length === 0 && <EmptyState />}
      {!loading && !error && reviews.length > 0 && (
        <ReviewList reviews={reviews} />
      )}
    </div>
  );
}