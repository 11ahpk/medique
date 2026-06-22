import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const availableSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  const emptyForm = {
    id: null,
    name: "",
    email: "",
    password: "",
    specialty: "",
    experience: "",
    fee: "",
    timeSlots: [],
  };

  const [formData, setFormData] = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(false);

  // FETCH DOCTORS
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/doctors");
      setDoctors(res.data.data || []);
    } catch (error) {
      console.error(error);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SLOT CHANGE
  const handleSlotChange = (slot) => {
    const exists = formData.timeSlots.includes(slot);

    setFormData({
      ...formData,
      timeSlots: exists
        ? formData.timeSlots.filter((s) => s !== slot)
        : [...formData.timeSlots, slot],
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        name: formData.name,
        email: formData.email,
        specialty: formData.specialty,
        experience: Number(formData.experience),
        fee: Number(formData.fee),
        timeSlots: formData.timeSlots,
      };

      if (!isEditing) {
        payload.password = formData.password;
        await API.post("/admin/doctors", payload);
      } else {
        await API.put(`/admin/doctors/${formData.id}`, payload);
      }

      setFormData(emptyForm);
      setIsEditing(false);
      fetchDoctors();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    } finally {
      setSubmitting(false);
    }
  };

  // EDIT
  const handleEdit = (doc) => {
    setFormData({
      id: doc.user._id,
      name: doc.user.name,
      email: doc.user.email,
      password: "",
      specialty: doc.profile?.specialty || "",
      experience: doc.profile?.experience || "",
      fee: doc.profile?.fee || "",
      timeSlots: doc.profile?.timeSlots || [],
    });

    setIsEditing(true);
  };

  // DELETE
  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;

    try {
      await API.delete(`/admin/doctors/${id}`);
      fetchDoctors();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Doctors Management</h1>

      {/* FORM */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h2 style={styles.sectionTitle}>
            {isEditing ? "Update Doctor" : "Add New Doctor"}
          </h2>

          <span style={styles.badge}>
            {isEditing ? "Editing Mode" : "New Entry"}
          </span>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          {!isEditing && (
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
            />
          )}

          <input
            name="specialty"
            placeholder="Specialty (e.g. Cardiology)"
            value={formData.specialty}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="experience"
            placeholder="Experience (years)"
            value={formData.experience}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="fee"
            placeholder="Consultation Fee"
            value={formData.fee}
            onChange={handleChange}
            style={styles.input}
          />

          {/* TIME SLOTS */}
          <div style={styles.slotBox}>
            <label style={styles.slotTitle}>Select Time Slots</label>

            <div style={styles.slotGrid}>
              {availableSlots.map((slot) => (
                <label key={slot} style={styles.slotItem}>
                  <input
                    type="checkbox"
                    checked={formData.timeSlots.includes(slot)}
                    onChange={() => handleSlotChange(slot)}
                  />
                  {slot}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={submitting} style={styles.btn}>
            {submitting
              ? "Saving..."
              : isEditing
              ? "Update Doctor"
              : "Add Doctor"}
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Doctors List</h2>

        {loading ? (
          <p>Loading doctors...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.thLeft}>Name</th>
                <th style={styles.th}>Specialty</th>
                <th style={styles.th}>Fee</th>
                <th style={styles.th}>Experience</th>
                <th style={styles.th}>Time Slots</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.user._id} style={styles.row}>
                  <td style={styles.tdLeft}>{doc.user.name}</td>
                  <td style={styles.td}>{doc.profile?.specialty}</td>
                  <td style={styles.td}>{doc.profile?.fee}</td>
                  <td style={styles.td}>{doc.profile?.experience}</td>
                  <td style={styles.tdSmall}>
                    {(doc.profile?.timeSlots || []).join(", ")}
                  </td>
                  <td style={styles.td}>
                    <button onClick={() => handleEdit(doc)} style={styles.editBtn}>
                      Edit
                    </button>

                    <button onClick={() => deleteDoctor(doc.user._id)} style={styles.deleteBtn}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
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

  title: {
    marginBottom: "15px",
    fontSize: "26px",
    color: "#0f172a",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    margin: 0,
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },

  badge: {
    fontSize: "12px",
    padding: "4px 10px",
    borderRadius: "20px",
    background: "#e0f2fe",
    color: "#0369a1",
    fontWeight: "bold",
  },

  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "12px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    outline: "none",
    background: "#f8fafc",
  },

  slotBox: {
    gridColumn: "1 / -1",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    background: "#f9fafb",
  },

  slotTitle: {
    fontWeight: "bold",
    fontSize: "13px",
    marginBottom: "10px",
    display: "block",
  },

  slotGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },

  slotItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    background: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #e2e8f0",
  },

  btn: {
    gridColumn: "1 / -1",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  thLeft: {
    textAlign: "left",
    padding: "12px",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },

  th: {
    textAlign: "center",
    padding: "12px",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },

  tdLeft: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #f1f5f9",
  },

  td: {
    textAlign: "center",
    padding: "12px",
    borderBottom: "1px solid #f1f5f9",
  },

  tdSmall: {
    textAlign: "center",
    padding: "12px",
    fontSize: "12px",
    color: "#64748b",
    borderBottom: "1px solid #f1f5f9",
  },

  row: {
    transition: "0.2s",
  },

  editBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    marginRight: "5px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};