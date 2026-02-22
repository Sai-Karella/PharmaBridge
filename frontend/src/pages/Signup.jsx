import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSignup(e) {
    e.preventDefault();
    if (!role) return alert("Select role");
    if (password !== confirmPassword) return alert("Passwords do not match");

    if (role === "admin") navigate("/admin-profile");
    else navigate("/shop-profile");
  }

  return (
    <>
      <Navbar />

      <div style={container}>
        <form style={form} onSubmit={handleSignup}>
          <h2 style={heading}>📝 Create Account</h2>

          <input type="text" placeholder="Full Name" style={input} required />
          <input type="email" placeholder="Email" style={input} required />

          <input
            type="password"
            placeholder="Password"
            style={input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            style={input}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <select
            style={input}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Role</option>
            <option value="admin">🏢 Medical Agency</option>
            <option value="shop">🏪 Medical Shop</option>
          </select>

          <button style={button}>Sign Up</button>
        </form>
      </div>
    </>
  );
}

const container = {
  height: "calc(100vh - 64px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f8fafc",
};

const form = {
  width: "420px",
  background: "white",
  padding: "35px",
  borderRadius: "10px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const heading = {
  marginBottom: "20px",
  color: "#1e3a8a",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #e2e8f0",
};

const button = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(to right, #1e3a8a, #dc2626)",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};