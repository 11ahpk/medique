import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";

export default function DoctorDetail() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {
    try {
      const res = await API.get(`/doctors/${id}`);
      setDoctor(res.data?.data || null);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!doctor) return <div style={styles.loading}>Doctor not found</div>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.name}>👨‍⚕️ {doctor.name}</h1>
        <p style={styles.subtitle}>
          {doctor.specialty} • {doctor.status}
        </p>
      </div>

      <div style={styles.card}>
        <div style={styles.grid}>
          <div style={styles.box}>
            📧 Email <b>{doctor.email}</b>
          </div>

          <div style={styles.box}>
            📞 Phone <b>{doctor.phone}</b>
          </div>

          <div style={styles.box}>
            ⏳ Experience <b>{doctor.experience} years</b>
          </div>

          <div style={styles.box}>
            💰 Fee <b>Rs {doctor.fee}</b>
          </div>
        </div>

        <div style={styles.section}>
          <h3>About</h3>
          <p>{doctor.bio || "No bio available"}</p>
        </div>

        <div style={styles.section}>
          <h3>Availability</h3>
          <div style={styles.tags}>
            {doctor.availabilityDays?.length ? (
              doctor.availabilityDays.map((d) => (
                <span key={d} style={styles.tag}>
                  {d}
                </span>
              ))
            ) : (
              <p>No availability</p>
            )}
          </div>
        </div>

        <div style={styles.section}>
          <h3>Time Slots</h3>
          <div style={styles.tags}>
            {doctor.timeSlots?.length ? (
              doctor.timeSlots.map((t) => (
                <span key={t} style={styles.tagBlue}>
                  {t}
                </span>
              ))
            ) : (
              <p>No slots</p>
            )}
          </div>
        </div>

        <Link to={`/patient/book/${doctor._id}`}>
          <button style={styles.button}>
            Book Appointment →
          </button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 25, background: "#f8fafc", minHeight: "100vh" },

  header: { marginBottom: 20 },

  name: { margin: 0, fontSize: 28, color: "#0f172a" },

  subtitle: { color: "#64748b" },

  card: {
    background: "#fff",
    padding: 25,
    borderRadius: 15,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 10,
    marginBottom: 20,
  },

  box: {
    background: "#f1f5f9",
    padding: 10,
    borderRadius: 10,
    fontSize: 13,
  },

  section: { marginTop: 15 },

  tags: { display: "flex", gap: 8, flexWrap: "wrap" },

  tag: {
    padding: "5px 10px",
    background: "#dcfce7",
    borderRadius: 20,
    fontSize: 12,
  },

  tagBlue: {
    padding: "5px 10px",
    background: "#dbeafe",
    borderRadius: 20,
    fontSize: 12,
  },

  button: {
    marginTop: 20,
    padding: "12px 18px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },

  loading: { padding: 40 },
};