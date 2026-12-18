export default function PageTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      {subtitle && (
        <p style={{ margin: "4px 0 0", color: "#666" }}>{subtitle}</p>
      )}
    </div>
  );
}