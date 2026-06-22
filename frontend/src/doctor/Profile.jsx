import { useEffect, useState } from "react";
import API from "../api/axios";

export default function DoctorProfile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    experience: "",
    fee: "",
    bio: "",
    availabilityDays: [],
    timeSlots: [],
  });

  const availableDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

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

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await API.get("/doctors/profile"); // ✅ FIXED ROUTE
      const data = res.data.data;

      setFormData({
        name: data.user?.name || "",
        email: data.user?.email || "",
        phone: data.profile?.phone || "",
        specialty: data.profile?.specialty || "",
        experience: data.profile?.experience || "",
        fee: data.profile?.fee || "",
        bio: data.profile?.bio || "",
        availabilityDays: data.profile?.availabilityDays || [],
        timeSlots: data.profile?.timeSlots || [],
      });
    } catch (error) {
      console.error("PROFILE LOAD ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleDay = (day) => {
    setFormData({
      ...formData,
      availabilityDays: formData.availabilityDays.includes(day)
        ? formData.availabilityDays.filter((d) => d !== day)
        : [...formData.availabilityDays, day],
    });
  };

  const toggleSlot = (slot) => {
    setFormData({
      ...formData,
      timeSlots: formData.timeSlots.includes(slot)
        ? formData.timeSlots.filter((s) => s !== slot)
        : [...formData.timeSlots, slot],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await API.put("/doctors/profile", formData); // ✅ FIXED ROUTE

      alert("Profile updated successfully");
      setEditing(false);
      fetchProfile();
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "25px" }}>
        <h2>Loading profile...</h2>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Doctor Profile</h1>

      <div style={styles.profileCard}>
        <div style={styles.avatar}>
          {formData.name?.charAt(0)?.toUpperCase()}
        </div>

        <h2>{formData.name}</h2>

        <p style={styles.specialty}>
          {formData.specialty || "Specialist"}
        </p>

        <div style={styles.infoGrid}>
          <Info label="Email" value={formData.email} />
          <Info label="Phone" value={formData.phone} />
          <Info label="Experience" value={`${formData.experience || 0} Years`} />
          <Info label="Fee" value={`Rs. ${formData.fee || 0}`} />
        </div>

        <div style={styles.section}>
          <h3>Available Days</h3>
          <p>
            {formData.availabilityDays.length
              ? formData.availabilityDays.join(", ")
              : "Not Added"}
          </p>
        </div>

        <div style={styles.section}>
          <h3>Time Slots</h3>
          <p>
            {formData.timeSlots.length
              ? formData.timeSlots.join(", ")
              : "Not Added"}
          </p>
        </div>

        <div style={styles.section}>
          <h3>Bio</h3>
          <p>{formData.bio || "No bio added."}</p>
        </div>

        <button onClick={() => setEditing(!editing)} style={styles.button}>
          {editing ? "Cancel Edit" : "Edit Profile"}
        </button>
      </div>

      {editing && (
        <div style={styles.card}>
          <h2>Edit Profile</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
            <input name="specialty" value={formData.specialty} onChange={handleChange} placeholder="Specialty" />
            <input name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience" />
            <input name="fee" value={formData.fee} onChange={handleChange} placeholder="Fee" />

            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              style={{ gridColumn: "1 / -1" }}
              placeholder="Bio"
            />

            <div style={{ gridColumn: "1 / -1" }}>
              <h3>Days</h3>
              <div style={styles.checkboxContainer}>
                {availableDays.map((day) => (
                  <label key={day}>
                    <input
                      type="checkbox"
                      checked={formData.availabilityDays.includes(day)}
                      onChange={() => toggleDay(day)}
                    />
                    {day}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <h3>Slots</h3>
              <div style={styles.checkboxContainer}>
                {availableSlots.map((slot) => (
                  <label key={slot}>
                    <input
                      type="checkbox"
                      checked={formData.timeSlots.includes(slot)}
                      onChange={() => toggleSlot(slot)}
                    />
                    {slot}
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" style={styles.button}>
              {saving ? "Saving..." : "Update Profile"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div style={styles.infoBox}>
      <p style={styles.label}>{label}</p>
      <p style={styles.value}>{value || "N/A"}</p>
    </div>
  );
}

const styles = {
  page: { padding: "25px", background: "#f8fafc", minHeight: "100vh" },
  title: { marginBottom: "20px" },
  profileCard: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "20px",
  },
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold",
  },
  specialty: { color: "#64748b", marginBottom: "20px" },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "12px",
    marginBottom: "20px",
  },
  infoBox: { background: "#f8fafc", padding: "10px", borderRadius: "8px" },
  label: { fontSize: "12px", color: "#64748b" },
  value: { fontWeight: "600" },
  section: { marginBottom: "10px" },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "12px",
  },
  checkboxContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
};