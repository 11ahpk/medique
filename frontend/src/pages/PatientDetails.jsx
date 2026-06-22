import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function PatientDetails() {
  const { id } = useParams();

  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/admin/patients/${id}`);

      console.log("PATIENT RESPONSE:", res.data);

      setPatient(res.data?.data?.patient || null);
      setAppointments(res.data?.data?.appointments || []);
    } catch (error) {
      console.error("Patient details error:", error);
      setPatient(null);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingBox}>
        <h2>Loading patient profile...</h2>
        <p>Please wait while we fetch medical history</p>
      </div>
    );
  }

  if (!patient) {
    return <h2>Patient not found</h2>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Patient Profile</h1>
        <p style={styles.subtitle}>
          Complete medical and appointment history
        </p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.name}>{patient.name || "N/A"}</h2>

        <div style={styles.grid}>
          <Info label="Email" value={patient.email} />
          <Info label="Role" value={patient.role} />
          <Info label="Phone" value={patient.phone} />
          <Info label="Patient ID" value={patient._id} />
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Appointment History</h2>

        {appointments.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            No appointments found for this patient
          </p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Doctor</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Time Slot</th>
                <th style={styles.th}>Token</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id}>
                  <td style={styles.td}>
                    {appt.doctorId?.name || "N/A"}
                  </td>

                  <td style={styles.td}>
                    {appt.appointmentDate
                      ? new Date(
                          appt.appointmentDate
                        ).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td style={styles.td}>
                    {appt.timeSlot || "N/A"}
                  </td>

                  <td style={styles.td}>
                    {appt.tokenNumber || "N/A"}
                  </td>

                  <td style={styles.td}>
                    <StatusBadge status={appt.status} />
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

function Info({ label, value }) {
  return (
    <div style={styles.infoBox}>
      <p style={styles.label}>{label}</p>
      <p style={styles.value}>{value || "N/A"}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    completed: { bg: "#DCFCE7", color: "#166534" },
    cancelled: { bg: "#FEE2E2", color: "#991B1B" },
    waiting: { bg: "#DBEAFE", color: "#1E3A8A" },
    in_progress: { bg: "#FEF9C3", color: "#854D0E" },
  };

  const style = map[status] || map.waiting;

  return (
    <span
      style={{
        padding: "5px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "600",
        background: style.bg,
        color: style.color,
        textTransform: "capitalize",
      }}
    >
      {status}
    </span>
  );
}

const styles = {
  page: {
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "15px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
  },

  loadingBox: {
    padding: "30px",
    color: "#0f172a",
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  name: {
    marginBottom: "15px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "10px",
  },

  infoBox: {
    padding: "10px",
    borderRadius: "8px",
    background: "#f8fafc",
  },

  label: {
    fontSize: "12px",
    color: "#64748b",
  },

  value: {
    fontWeight: "600",
  },

  sectionTitle: {
    marginBottom: "10px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #e2e8f0",
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #e2e8f0",
  },
};