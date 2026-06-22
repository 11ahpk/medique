import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(res.data);
      setFormData({
        name: res.data.name || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/auth/update-me",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUser(res.data);
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  if (loading) return <div style={styles.loading}>Loading profile...</div>;
  if (!user) return <div style={styles.loading}>User not found</div>;

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>My Profile</h1>
        <p style={styles.subtitle}>Account information & system role</p>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        <div style={styles.avatar}>
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h2 style={styles.name}>{user.name}</h2>
        <span style={styles.role}>{user.role}</span>

        {/* EDIT BUTTON */}
        <button style={styles.editBtn} onClick={() => setIsEditing(true)}>
          Edit Profile
        </button>

        {/* INFO GRID */}
        <div style={styles.grid}>
          <div style={styles.box}>
            <p>Email</p>
            <b>{user.email}</b>
          </div>

          <div style={styles.box}>
            <p>Phone</p>
            <b>{user.phone || "Not Available"}</b>
          </div>

          <div style={styles.box}>
            <p>User ID</p>
            <b style={{ fontSize: "12px" }}>{user._id}</b>
          </div>

          <div style={styles.box}>
            <p>Role</p>
            <b style={styles.roleText}>{user.role}</b>
          </div>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {isEditing && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2>Edit Profile</h2>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              style={styles.input}
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              style={styles.input}
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              style={styles.input}
            />

            <div style={styles.modalActions}>
              <button style={styles.saveBtn} onClick={handleUpdate}>
                Save
              </button>
              <button
                style={styles.cancelBtn}
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  page: {
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "20px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    marginTop: "5px",
  },

  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    maxWidth: "600px",
    textAlign: "center",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold",
    margin: "0 auto 10px",
  },

  name: {
    margin: "5px 0",
    color: "#0f172a",
  },

  role: {
    padding: "4px 10px",
    borderRadius: "20px",
    background: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  editBtn: {
    marginTop: "15px",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },

  grid: {
    marginTop: "20px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    textAlign: "left",
  },

  box: {
    background: "#f1f5f9",
    padding: "12px",
    borderRadius: "10px",
  },

  roleText: {
    textTransform: "capitalize",
    color: "#2563eb",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },

  /* MODAL */
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    width: "350px",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  modalActions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  saveBtn: {
    background: "#16a34a",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  cancelBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};