import ReviewCard from "./ReviewCard";

export default function ReviewList({ reviews }) {
  return (
    <div style={{ display: "grid", gap: "12px" }}>
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}