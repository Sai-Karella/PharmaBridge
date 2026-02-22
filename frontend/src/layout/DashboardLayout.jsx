import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ role, children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9" }}>
      <Sidebar role={role} />
      <div style={{ flex: 1, padding: "30px" }}>{children}</div>
    </div>
  );
}