import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function ShopProfile() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/shop");
  }

  return (
    <>
      <Navbar />

      <div style={container}>
        <form style={form} onSubmit={handleSubmit}>
<h2 style={{ color: "#1e3a8a", marginBottom: "20px" }}>
  🏪 Medical Shop Registration
</h2>
          <input style={input} placeholder="Shop Name" required />
          <input style={input} placeholder="Owner Name" required />
          <input style={input} placeholder="Drug License Number" required />
          <input style={input} placeholder="GST Number" required />
          <input style={input} placeholder="Pharmacist Name" required />
          <input style={input} placeholder="Contact Number" required />
          <input style={input} placeholder="Official Email" required />
          <textarea style={input} placeholder="Shop Address" required />

          <select style={input} required>
            <option value="">Select Store Type</option>
            <option>Retail</option>
            <option>Wholesale</option>
          </select>

          <button style={button}>Complete Registration</button>
        </form>
      </div>
    </>
  );
}

const container = {
  padding: "40px",
  background: "#f1f5f9",
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
};

const form = {
  width: "500px",
  background: "white",
  padding: "30px",
  borderRadius: "8px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const heading = {
  marginBottom: "20px",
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