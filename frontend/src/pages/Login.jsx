import Navbar from "../components/Navbar";

export default function Login() {
  return (
    <>
      <Navbar />

      <div style={container}>
        <div style={form}>
          <h2 style={heading}>🔐 Login</h2>

          <input type="email" placeholder="Email" style={input} />
          <input type="password" placeholder="Password" style={input} />

          <button style={button}>Login</button>
        </div>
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
  width: "380px",
  background: "white",
  padding: "30px",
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