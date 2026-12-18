import useReviews from "../hooks/useReviews";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import ReviewList from "../components/ReviewList";
import PageTitle from "../components/PageTitle";

export default function ReviewListPage() {
  const { reviews, loading, error, refetch } = useReviews();

  return (
    <div>
      <PageTitle title="리뷰 목록" subtitle="책을 읽고 남긴 감상을 모아봤어요." />
      {loading && <Loading />}
      {error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && reviews.length === 0 && <EmptyState />}
      {!loading && !error && reviews.length > 0 && (
        <ReviewList reviews={reviews} />
      )}
    </div>
  );
}