export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
      }}
    >
      <p style={{ color: "#64748b" }}>{title}</p>
      <h2 style={{ color: "#0f766e" }}>{value}</h2>
    </div>
  );
}