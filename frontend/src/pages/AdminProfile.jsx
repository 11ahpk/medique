import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AdminProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  // ======================
  // FETCH PROFILE
  // ======================
  const fetchProfile = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await API.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data?.user || res.data);
    } catch (error) {
      console.log("PROFILE ERROR:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // LOGOUT
  // ======================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // ======================
  // CHANGE PASSWORD
  // ======================
  const changePassword = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/auth/change-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data?.message || "Password updated successfully");

      setOldPassword("");
      setNewPassword("");
    } catch (error) {
      console.log(
        "CHANGE PASSWORD ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to change password. Check console."
      );
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading profile...</div>;
  }

  if (!user) {
    return <div style={styles.loading}>No user found</div>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Admin Profile</h1>

      {/* PROFILE CARD */}
      <div style={styles.card}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.name}>{user.name}</h2>
            <p style={styles.email}>{user.email}</p>
          </div>

          <span style={styles.roleBadge}>{user.role}</span>
        </div>

        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* CHANGE PASSWORD */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Change Password</h2>

        <form onSubmit={changePassword} style={styles.form}>
          <input
            type="password"
            placeholder="Old Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.primaryBtn}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "20px",
    background: "#f6f7fb",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  title: {
    marginBottom: "20px",
    color: "#111827",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    margin: 0,
    fontSize: "22px",
  },

  email: {
    margin: "5px 0 0 0",
    color: "#6b7280",
  },

  roleBadge: {
    background: "#2563EB",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  logoutBtn: {
    marginTop: "15px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  sectionTitle: {
    marginBottom: "10px",
  },

  form: {
    display: "grid",
    gap: "10px",
    maxWidth: "400px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    outline: "none",
  },

  primaryBtn: {
    background: "#2563EB",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  loading: {
    padding: "20px",
    fontSize: "18px",
  },
};