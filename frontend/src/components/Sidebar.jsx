import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div
      style={{
        width: "240px",
        background: "#0f172a",
        color: "white",
        padding: "25px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>PharmaBridge</h2>

      {role === "admin" && (
        <>
          <Nav to="/admin" label="Dashboard" />
          <Nav to="/medicines" label="Medicines" />
          <Nav to="/orders" label="Orders" />
        </>
      )}

      {role === "shop" && (
        <>
          <Nav to="/shop" label="Dashboard" />
          <Nav to="/browse" label="Browse Medicines" />
          <Nav to="/cart" label="Cart" />
        </>
      )}
    </div>
  );
}

function Nav({ to, label }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <Link
        to={to}
        style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
      >
        {label}
      </Link>
    </div>
  );
}