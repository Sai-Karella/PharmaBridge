import DashboardLayout from "../layout/DashboardLayout";
import StatCard from "../components/StatCard";

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <h1>Admin Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>
        <StatCard title="Total Medicines" value="1250" />
        <StatCard title="Orders Today" value="86" />
        <StatCard title="Medical Shops" value="240" />
        <StatCard title="Revenue" value="₹8.4L" />
      </div>
    </DashboardLayout>
  );
}