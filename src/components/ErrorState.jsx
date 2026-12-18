import Button from "./Button";

export default function ErrorState({ message, onRetry }) {
  return (
    <div style={{ padding: "24px", textAlign: "center", color: "crimson" }}>
      <p>요청에 실패했습니다. 다시 시도하세요.</p>
      {message && <p style={{ fontSize: "14px" }}>({message})</p>}
      {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}