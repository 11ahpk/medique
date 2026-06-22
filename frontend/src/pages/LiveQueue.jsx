import { useEffect, useState } from "react";
import API from "../api/axios";

export default function LiveQueue() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [loading, setLoading] = useState(false);

  const [queue, setQueue] = useState({
    current: null,
    next: null,
    waiting: [],
  });

  // =========================
  // LOAD DOCTORS
  // =========================
  useEffect(() => {
    fetchDoctors();
  }, []);

  // =========================
  // AUTO REFRESH QUEUE
  // =========================
  useEffect(() => {
    if (!selectedDoctor) return;

    fetchQueue(selectedDoctor);

    const interval = setInterval(() => {
      fetchQueue(selectedDoctor);
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedDoctor]);

  // =========================
  // GET DOCTORS
  // =========================
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/admin/doctors");
      setDoctors(res.data.data || []);
    } catch (err) {
      console.log("Doctors error:", err);
    }
  };

  // =========================
  // GET QUEUE (FIXED ROUTE)
  // =========================
  const fetchQueue = async (doctorId) => {
    try {
      const res = await API.get(`/queue/${doctorId}`);

      setQueue(
        res.data?.data || {
          current: null,
          next: null,
          waiting: [],
        }
      );
    } catch (err) {
      console.log("Queue error:", err.response?.data || err.message);

      setQueue({
        current: null,
        next: null,
        waiting: [],
      });
    }
  };

  // =========================
  // CALL NEXT PATIENT (FIXED ROUTE)
  // =========================
  const callNext = async () => {
    try {
      setLoading(true);

      await API.post(`/queue/call-next/${selectedDoctor}`);

      fetchQueue(selectedDoctor);
    } catch (err) {
      console.log("Call next error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Live Queue System</h1>

      {/* CONTROL PANEL */}
      <div style={styles.card}>
        <div style={styles.controlRow}>
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            style={styles.select}
          >
            <option value="">Select Doctor</option>

            {doctors.map((d) => (
              <option key={d.user._id} value={d.user._id}>
                {d.user.name}
              </option>
            ))}
          </select>

          <button
            onClick={callNext}
            disabled={!selectedDoctor || loading}
            style={{
              ...styles.button,
              opacity: !selectedDoctor || loading ? 0.5 : 1,
              cursor: !selectedDoctor ? "not-allowed" : "pointer",
            }}
          >
            ▶ {loading ? "Calling..." : "Call Next Patient"}
          </button>
        </div>
      </div>

      {/* QUEUE GRID */}
      <div style={styles.grid}>
        {/* CURRENT */}
        <div style={styles.card}>
          <h2>🟢 Current Patient</h2>

          {queue.current?.patientId ? (
            <div style={styles.bigText}>
              {queue.current.patientId.name}
              <p style={styles.subText}>
                Token: {queue.current.tokenNumber}
              </p>
            </div>
          ) : (
            <p style={styles.empty}>No patient in service</p>
          )}
        </div>

        {/* NEXT */}
        <div style={styles.card}>
          <h2>⏭ Next Patient</h2>

          {queue.next?.patientId ? (
            <div style={styles.bigText}>
              {queue.next.patientId.name}
              <p style={styles.subText}>
                Token: {queue.next.tokenNumber}
              </p>
            </div>
          ) : (
            <p style={styles.empty}>No next patient</p>
          )}
        </div>

        {/* WAITING */}
        <div style={styles.card}>
          <h2>⏳ Waiting List</h2>

          {queue.waiting?.length > 0 ? (
            queue.waiting.map((p) => (
              <div key={p._id} style={styles.listItem}>
                <span>{p.patientId?.name}</span>
                <span style={styles.token}>{p.tokenNumber}</span>
              </div>
            ))
          ) : (
            <p style={styles.empty}>No waiting patients</p>
          )}
        </div>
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
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  controlRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    minWidth: "250px",
  },

  button: {
    background: "#2563EB",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },

  bigText: {
    fontSize: "18px",
    fontWeight: "bold",
  },

  subText: {
    fontSize: "14px",
    color: "#6b7280",
  },

  empty: {
    color: "#9ca3af",
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },

  token: {
    fontWeight: "bold",
    color: "#2563EB",
  },
};