import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>
      <Navbar />

      <div
        style={{
          height: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #1e3a8a, #dc2626)",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "48px" }}>💊 PharmaBridge</h1>
        <p style={{ marginTop: "15px", fontSize: "18px" }}>
          Connecting Distributors & Medical Stores
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link to="/signup" style={btn}>Get Started</Link>
          <Link to="/login" style={{ ...btn, marginLeft: "15px" }}>
            Login
          </Link>
        </div>
      </div>
    </>
  );
}

const btn = {
  padding: "12px 24px",
  background: "white",
  color: "#1e3a8a",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "bold",
};