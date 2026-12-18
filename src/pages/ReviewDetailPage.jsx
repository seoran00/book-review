
import { Link, useNavigate, useParams } from "react-router-dom";
import useReviewDetail from "../hooks/useReviewDetail";
import useDeleteReview from "../hooks/useDeleteReview";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function ReviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { review, loading, error, refetch } = useReviewDetail(id);
  const { deleteReview, deleting, deleteError } = useDeleteReview();

  async function handleDelete() {
    if (!window.confirm("정말 이 리뷰를 삭제하시겠습니까?")) return;

    const success = await deleteReview(id);

    if (success) {
      navigate("/reviews");
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!review) return <EmptyState message="리뷰를 찾을 수 없습니다." />;

  return (
    <div>
      <Link to="/reviews">← 목록으로</Link>

      <h1>{review.title}</h1>
      <p>
        {review.author} · {"⭐".repeat(review.rating)}
      </p>
      <p>{review.content}</p>
      <small>
        {new Date(review.created_at).toLocaleDateString("ko-KR")}
      </small>

      <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
        <Link to={`/reviews/${id}/edit`}>리뷰 수정하기</Link>

        <button onClick={handleDelete} disabled={deleting}>
          {deleting ? "삭제 중..." : "리뷰 삭제하기"}
        </button>
      </div>

      {deleteError && (
        <p style={{ color: "crimson" }}>
          삭제에 실패했습니다: {deleteError}
        </p>
      )}
    </div>
  );
}
