import { useState } from "react";
import Button from "./Button";

export default function ReviewForm({
  initialValues,
  onSubmit,
  submitting,
  submitError,
  submitLabel = "저장",
}) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [author, setAuthor] = useState(initialValues?.author ?? "");
  const [content, setContent] = useState(initialValues?.content ?? "");
  const [rating, setRating] = useState(initialValues?.rating ?? 5);
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!title.trim()) next.title = "제목을 입력하세요.";
    if (!content.trim()) next.content = "내용을 입력하세요.";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),
      rating: Number(rating),
    });
  }

  const fieldStyle = { display: "block", width: "100%", marginTop: "4px" };
  const errorStyle = { color: "crimson", fontSize: "14px", margin: "4px 0 0" };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: "16px", maxWidth: "480px", margin: "0 auto", textAlign: "left" }}
    >
      <label>
        제목 *
        <input
          style={fieldStyle}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
        />
        {errors.title && <p style={errorStyle}>{errors.title}</p>}
      </label>

      <label>
        저자
        <input
          style={fieldStyle}
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          disabled={submitting}
        />
      </label>

      <label>
        내용 *
        <textarea
          style={fieldStyle}
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={submitting}
        />
        {errors.content && <p style={errorStyle}>{errors.content}</p>}
      </label>

      <label>
        별점
        <select
          style={fieldStyle}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          disabled={submitting}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {"⭐".repeat(n)} ({n}점)
            </option>
          ))}
        </select>
      </label>

      {submitError && (
        <p style={errorStyle}>저장에 실패했습니다. 다시 시도하세요. ({submitError})</p>
      )}

      <Button type="submit" disabled={submitting}>
        {submitting ? "저장 중..." : submitLabel}
      </Button>
    </form>
  );
}