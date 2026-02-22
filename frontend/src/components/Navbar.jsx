import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        height: "64px",
        background: "linear-gradient(to right, #1e3a8a, #dc2626)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        color: "white",
      }}
    >
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        💊 PharmaBridge
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavItem to="/">Home</NavItem>
        <NavItem to="/login">Login</NavItem>
        <NavItem to="/signup">Signup</NavItem>
      </div>
    </nav>
  );
}

function NavItem({ to, children }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: "white",
        fontWeight: "500",
      }}
    >
      {children}
    </Link>
  );
}