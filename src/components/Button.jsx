export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
}) {
  const colors = {
    primary: { background: "#2563eb", color: "white" },
    danger: { background: "#dc2626", color: "white" },
    ghost: { background: "#f3f4f6", color: "#111" },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...colors[variant],
        border: "none",
        borderRadius: "6px",
        padding: "8px 16px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}