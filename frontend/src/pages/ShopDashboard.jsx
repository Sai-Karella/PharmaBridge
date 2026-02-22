import DashboardLayout from "../layout/DashboardLayout";
import StatCard from "../components/StatCard";

export default function ShopDashboard() {
  return (
    <DashboardLayout role="shop">
      <h1 style={{ marginBottom: "30px" }}>Shop Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px"
      }}>
        <StatCard title="Orders Placed" value="42" />
        <StatCard title="Pending Orders" value="5" />
        <StatCard title="Total Purchase" value="₹1.2L" />
      </div>
    </DashboardLayout>
  );
}