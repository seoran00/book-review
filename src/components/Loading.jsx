export default function Loading({ text = "불러오는 중..." }) {
  return <p style={{ padding: "24px", textAlign: "center" }}>⏳ {text}</p>;
}