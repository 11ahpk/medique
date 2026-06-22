import { useEffect, useState } from "react";
import axios from "axios";

export default function Appointments() {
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

  const cancelAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:5000/api/appointments/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Appointment cancelled");
      fetchAppointments();
    } catch (error) {
      alert(
        error?.response?.data?.message || "Cancel failed"
      );
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading appointments...</div>;
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>My Appointments</h1>
        <p style={styles.subtitle}>
          View and manage your hospital bookings
        </p>
      </div>

      {/* EMPTY STATE */}
      {appointments.length === 0 && (
        <div style={styles.empty}>
          No appointments found
        </div>
      )}

      {/* LIST */}
      <div style={styles.list}>
        {appointments.map((appointment) => (
          <div key={appointment._id} style={styles.card}>
            {/* TOP ROW */}
            <div style={styles.topRow}>
              <h3 style={styles.doctor}>
                👨‍⚕️ {appointment.doctorId?.name}
              </h3>

              <span
                style={{
                  ...styles.badge,
                  background:
                    appointment.status === "waiting"
                      ? "#fef3c7"
                      : appointment.status === "completed"
                      ? "#dcfce7"
                      : "#fee2e2",
                  color:
                    appointment.status === "waiting"
                      ? "#92400e"
                      : appointment.status === "completed"
                      ? "#166534"
                      : "#991b1b",
                }}
              >
                {appointment.status}
              </span>
            </div>

            {/* DETAILS */}
            <div style={styles.info}>
              <p>📅 {new Date(appointment.appointmentDate).toLocaleDateString()}</p>
              <p>⏰ {appointment.timeSlot}</p>
              <p>🎫 Token: {appointment.tokenNumber}</p>
              <p>🔢 Queue: {appointment.queueNumber}</p>
            </div>

            {/* ACTIONS */}
            {appointment.status === "waiting" && (
              <button
                onClick={() => cancelAppointment(appointment._id)}
                style={styles.cancelBtn}
              >
                Cancel Appointment
              </button>
            )}
          </div>
        ))}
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

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  doctor: {
    margin: 0,
    color: "#0f172a",
  },

  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  info: {
    fontSize: "13px",
    color: "#475569",
    lineHeight: "22px",
  },

  cancelBtn: {
    marginTop: "12px",
    padding: "8px 12px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  empty: {
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    color: "#64748b",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },
};