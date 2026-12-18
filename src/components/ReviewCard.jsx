import { Link } from "react-router-dom";

export default function ReviewCard({ review }) {
  return (
    <Link
      to={`/reviews/${review.id}`}
      style={{
        display: "block",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <h3 style={{ margin: 0 }}>{review.title}</h3>
      <p style={{ margin: "4px 0" }}>
        {review.author} · {"⭐".repeat(review.rating)}
      </p>
      <p style={{ margin: 0 }}>{review.content}</p>
    </Link>
  );
}