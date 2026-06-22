import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const token = res.data?.token;
      const role = res.data?.user?.role;

      if (!token) return setError("Invalid server response (no token)");
      if (!role) return setError("Role missing from server response");

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "admin") navigate("/");
      else if (role === "patient") navigate("/patient/dashboard");
      else if (role === "doctor") navigate("/doctor/queue");
      else setError("Unknown role");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <h1 style={styles.brand}>🏥 MEDIQUE</h1>

          <p style={styles.tagline}>
            Hospital Management & Queue System
          </p>

          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Secure Unified Login</p>
            <p style={styles.infoText}>
              Access your dashboard based on your assigned role:
              Admin, Doctor, or Patient.
            </p>
          </div>

          <div style={styles.note}>
            🔒 All access is monitored and encrypted
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.rightPanel}>
        <div style={styles.card}>
          <h2 style={styles.title}>Sign In</h2>
          <p style={styles.subtitle}>Access your dashboard securely</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleLogin} style={styles.form}>
            <input
              style={styles.input}
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p style={styles.registerText}>
            Don’t have an account?{" "}
            <Link to="/register" style={styles.registerLink}>
              Create new account
            </Link>
          </p>

          <p style={styles.footer}>
            Secure access for authorized users only
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial",
    background: "#0f172a",
  },

  /* LEFT SIDE */
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #1e3a8a, #0f172a)",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",   // ✅ THIS FIXES CENTERING
    padding: "80px",
  },

  leftContent: {
    maxWidth: "450px",
    display: "flex",
    flexDirection: "column",
  },

  brand: {
    fontSize: "48px",
    fontWeight: "700",
    margin: "0 0 12px 0",
  },

  tagline: {
    fontSize: "18px",
    opacity: 0.9,
    margin: "0 0 35px 0",
    lineHeight: "28px",
  },

  infoBox: {
    padding: "20px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
  },

  infoTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#ffffff",
  },

  infoText: {
    fontSize: "14px",
    color: "#cbd5e1",
    lineHeight: "24px",
    margin: 0,
  },

  note: {
    marginTop: "24px",
    fontSize: "13px",
    color: "#cbd5e1",
  },

  /* RIGHT SIDE */
  rightPanel: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0b1220",
  },

  card: {
    width: "380px",
    padding: "35px",
    borderRadius: "15px",
    background: "#111827",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.05)",
  },

  title: {
    color: "white",
    marginBottom: "5px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
    outline: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },

  error: {
    background: "#7f1d1d",
    color: "white",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    fontSize: "13px",
  },

  registerText: {
    marginTop: "15px",
    fontSize: "12px",
    color: "#94a3b8",
    textAlign: "center",
  },

  registerLink: {
    color: "#60a5fa",
    textDecoration: "none",
    fontWeight: "bold",
  },

  footer: {
    marginTop: "10px",
    fontSize: "11px",
    color: "#64748b",
    textAlign: "center",
  },
};