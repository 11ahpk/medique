import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/appointments/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(res.data.appointments);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const upcoming = appointments.find((a) => a.status === "waiting");

  const stats = [
    {
      title: "Total Appointments",
      value: appointments.length,
      color: "#2563eb",
    },
    {
      title: "Upcoming",
      value: appointments.filter((a) => a.status === "waiting").length,
      color: "#f59e0b",
    },
    {
      title: "Completed",
      value: appointments.filter((a) => a.status === "completed").length,
      color: "#10b981",
    },
    {
      title: "Cancelled",
      value: appointments.filter((a) => a.status === "cancelled").length,
      color: "#ef4444",
    },
  ];

  if (loading) {
    return <div style={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>Patient Dashboard</h1>
        <p style={styles.subtitle}>
          Welcome back 👋 Here’s your health overview
        </p>
      </div>

      {/* STATS */}
      <div style={styles.grid}>
        {stats.map((item, index) => (
          <div key={index} style={styles.card}>
            <div style={{ ...styles.icon, background: item.color }} />
            <h3 style={styles.cardTitle}>{item.title}</h3>
            <h2 style={styles.cardValue}>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* NEXT APPOINTMENT */}
      {upcoming && (
        <div style={styles.nextCard}>
          <h2 style={{ marginBottom: 10 }}>🩺 Next Appointment</h2>

          <div style={styles.row}>
            <span>👨‍⚕️ Doctor:</span>
            <b>{upcoming.doctorId?.name}</b>
          </div>

          <div style={styles.row}>
            <span>📅 Date:</span>
            <b>
              {new Date(upcoming.appointmentDate).toLocaleDateString()}
            </b>
          </div>

          <div style={styles.row}>
            <span>⏰ Time:</span>
            <b>{upcoming.timeSlot}</b>
          </div>

          <div style={styles.row}>
            <span>🎫 Token:</span>
            <b>{upcoming.tokenNumber}</b>
          </div>

          <div style={styles.row}>
            <span>🔢 Queue:</span>
            <b>{upcoming.queueNumber}</b>
          </div>

          <div style={styles.badge}>
            Status: {upcoming.status}
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= WHITE THEME STYLES ================= */
const styles = {
  page: {
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh",
    color: "#0f172a",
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
    marginTop: "5px",
    color: "#64748b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginBottom: "25px",
  },

  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  icon: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    marginBottom: "10px",
  },

  cardTitle: {
    fontSize: "14px",
    color: "#64748b",
  },

  cardValue: {
    fontSize: "24px",
    marginTop: "5px",
    color: "#0f172a",
  },

  nextCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    color: "#334155",
  },

  badge: {
    marginTop: "15px",
    display: "inline-block",
    padding: "6px 12px",
    background: "#2563eb",
    color: "white",
    borderRadius: "20px",
    fontSize: "12px",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },
};