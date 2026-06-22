import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      const res = await API.get("/appointments");

      console.log("APPOINTMENTS RESPONSE:", res.data);

      setAppointments(res.data?.appointments || []);
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const resetFilters = () => {
    setStatus("");
    setDoctor("");
    setDate("");
  };

  const filteredAppointments = appointments.filter((a) => {
    const matchesStatus =
      !status || a.status === status;

    const matchesDoctor =
      !doctor ||
      a.doctorId?.name
        ?.toLowerCase()
        .includes(doctor.toLowerCase());

    const matchesDate =
      !date ||
      new Date(a.appointmentDate)
        .toISOString()
        .split("T")[0] === date;

    return (
      matchesStatus &&
      matchesDoctor &&
      matchesDate
    );
  });

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Appointments</h1>
        <p style={styles.subtitle}>
          Manage all hospital appointments
        </p>
      </div>

      <div style={styles.card}>
        <div style={styles.grid}>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.input}
          >
            <option value="">All Status</option>
            <option value="waiting">Waiting</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <input
            style={styles.input}
            placeholder="Doctor name"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          />

          <input
            type="date"
            style={styles.input}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button
            onClick={resetFilters}
            style={styles.btn}
          >
            Reset
          </button>
        </div>
      </div>

      <div style={styles.card}>
        {loading ? (
          <p>Loading appointments...</p>
        ) : filteredAppointments.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Token</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((a) => (
                <tr key={a._id}>
                  <td>
                    {a.patientId?.name || "N/A"}
                  </td>

                  <td>
                    {a.doctorId?.name || "N/A"}
                  </td>

                  <td>
                    {a.appointmentDate
                      ? new Date(
                          a.appointmentDate
                        ).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    {a.timeSlot || "N/A"}
                  </td>

                  <td>
                    {a.tokenNumber || "N/A"}
                  </td>

                  <td>
                    {a.status || "N/A"}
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
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "10px",
  },

  input: {
    padding: "10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
  },

  btn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};