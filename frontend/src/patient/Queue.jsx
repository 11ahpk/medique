import { useEffect, useState } from "react";
import axios from "axios";

export default function Queue() {
  const [appointments, setAppointments] = useState([]);
  const [queueInfo, setQueueInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    if (appointments.length > 0) {
      const active = appointments.find((a) => {
        const status = (a.status || "").toLowerCase();
        return (
          status === "waiting" ||
          status === "in_progress" ||
          status === "pending" ||
          status === "scheduled"
        );
      });

      if (active) {
        const doctorId =
          typeof active.doctorId === "object"
            ? active.doctorId?._id
            : active.doctorId;

        if (!doctorId) {
          setLoading(false);
          return;
        }

        fetchQueueStatus(doctorId);

        const interval = setInterval(() => {
          fetchQueueStatus(doctorId);
        }, 5000);

        return () => clearInterval(interval);
      } else {
        setQueueInfo(null);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, [appointments]);

  // =========================
  // GET APPOINTMENTS
  // =========================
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

      setAppointments(res.data?.appointments || res.data?.data || []);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // =========================
  // GET QUEUE
  // =========================
  const fetchQueueStatus = async (doctorId) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/queue/${doctorId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQueueInfo(res.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setQueueInfo(null);
      setLoading(false);
    }
  };

  // =========================
  // UI STATES
  // =========================
  if (loading) {
    return <div style={styles.loading}>Loading queue...</div>;
  }

  if (!queueInfo) {
    return (
      <div style={styles.empty}>
        <h2>No Active Queue</h2>
        <p>You don’t have any active appointments right now.</p>

        <p style={{ fontSize: "12px", color: "#999" }}>
          Debug: {appointments.length} appointments found
        </p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Live Queue</h1>
        <p style={styles.subtitle}>Real-time hospital queue tracking</p>
      </div>

      <div style={styles.card}>
        {/* TOKEN */}
        <div style={styles.tokenBox}>
          <p style={styles.tokenLabel}>Your Token</p>

          <h1 style={styles.token}>
            {queueInfo.current?.tokenNumber ||
              queueInfo.next?.tokenNumber ||
              "N/A"}
          </h1>
        </div>

        {/* STATUS */}
        <div style={styles.statusRow}>
          <span
            style={{
              ...styles.badge,
              background:
                queueInfo.current?.status === "waiting"
                  ? "#fef3c7"
                  : queueInfo.current?.status === "in_progress"
                  ? "#dbeafe"
                  : "#dcfce7",
              color:
                queueInfo.current?.status === "waiting"
                  ? "#92400e"
                  : queueInfo.current?.status === "in_progress"
                  ? "#1d4ed8"
                  : "#166534",
            }}
          >
            {queueInfo.current?.status || "waiting"}
          </span>
        </div>

        {/* GRID */}
        <div style={styles.grid}>
          <div style={styles.box}>
            <h3>{Math.max((queueInfo.waiting?.length || 0) - 1, 0)}</h3>
            <p>Patients Ahead</p>
          </div>

          <div style={styles.box}>
            <h3>5s</h3>
            <p>Auto Refresh</p>
          </div>
        </div>

        {/* MESSAGE */}
        <div style={styles.messageBox}>
          {queueInfo.current?.status === "waiting" && (
            <p>⏳ Please wait for your turn.</p>
          )}

          {queueInfo.current?.status === "in_progress" && (
            <p>🩺 Doctor is ready for you now.</p>
          )}

          {queueInfo.current?.status === "completed" && (
            <p>✅ Appointment completed.</p>
          )}
        </div>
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

  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    maxWidth: "500px",
  },

  tokenBox: {
    textAlign: "center",
    marginBottom: "20px",
  },

  tokenLabel: {
    color: "#64748b",
    marginBottom: "5px",
  },

  token: {
    fontSize: "48px",
    margin: 0,
    color: "#2563eb",
  },

  statusRow: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },

  badge: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "15px",
  },

  box: {
    background: "#f1f5f9",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
  },

  messageBox: {
    marginTop: "10px",
    padding: "12px",
    background: "#f8fafc",
    borderRadius: "10px",
    textAlign: "center",
    color: "#334155",
  },

  empty: {
    padding: "40px",
    textAlign: "center",
    color: "#64748b",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },
};