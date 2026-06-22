import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    completedAppointments: 0,
    pendingAppointments: 0,
    cancelledAppointments: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/admin/dashboard");

      const data = res.data?.data?.stats;
      const recent = res.data?.data?.recentAppointments || [];

      setStats({
        totalPatients: data?.totalPatients || 0,
        totalDoctors: data?.totalDoctors || 0,
        totalAppointments: data?.totalAppointments || 0,
        completedAppointments: data?.completedAppointments || 0,
        pendingAppointments: data?.pendingAppointments || 0,
        cancelledAppointments: data?.cancelledAppointments || 0,
      });

      setAppointments(recent);
    } catch (err) {
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <div style={styles.loading}>Loading Dashboard...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  const chartData = [
    { name: "Patients", value: stats.totalPatients },
    { name: "Doctors", value: stats.totalDoctors },
    { name: "Appointments", value: stats.totalAppointments },
  ];

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>🏥 Admin Dashboard</h1>
        <p style={styles.subtitle}>Hospital analytics & system overview</p>
      </div>

      {/* CARDS */}
      <div style={styles.grid}>
        <Card title="Patients" value={stats.totalPatients} color="#2563eb" />
        <Card title="Doctors" value={stats.totalDoctors} color="#16a34a" />
        <Card title="Appointments" value={stats.totalAppointments} color="#f59e0b" />
        <Card title="Completed" value={stats.completedAppointments} color="#10b981" />
        <Card title="Pending" value={stats.pendingAppointments} color="#ef4444" />
        <Card title="Cancelled" value={stats.cancelledAppointments} color="#6b7280" />
      </div>

      {/* CHART */}
      <div style={styles.chartCard}>
        <h2>System Analytics</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#2563EB" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* TABLE */}
      <div style={styles.tableCard}>
        <h2>Recent Appointments</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th style={styles.center}>Date</th>
              <th style={styles.center}>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} style={styles.row}>
                <td>{a.patientId?.name}</td>
                <td>{a.doctorId?.name}</td>

                <td style={styles.center}>
                  {new Date(a.appointmentDate).toLocaleDateString()}
                </td>

                <td style={styles.center}>
                  <span style={{ ...styles.status, ...getStatusStyle(a.status) }}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= CARD ================= */

function Card({ title, value, color }) {
  return (
    <div style={{ ...styles.card, borderLeft: `5px solid ${color}` }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

/* STATUS COLORS */
function getStatusStyle(status) {
  switch (status) {
    case "completed":
      return { background: "#dcfce7", color: "#166534" };
    case "pending":
      return { background: "#fef9c3", color: "#854d0e" };
    case "cancelled":
      return { background: "#fee2e2", color: "#991b1b" };
    default:
      return { background: "#e5e7eb", color: "#374151" };
  }
}

/* ================= SAFE STYLES ================= */

const styles = {
  page: {
    padding: 25,
    background: "#f8fafc",
    minHeight: "100vh",
  },

  header: {
    marginBottom: 20,
    animation: "fadeIn 0.3s ease-in",
  },

  title: { fontSize: 28 },
  subtitle: { color: "#64748b" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: 15,
  },

  card: {
    background: "#fff",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    transition: "0.2s",
  },

  chartCard: {
    marginTop: 25,
    background: "#fff",
    padding: 20,
    borderRadius: 12,
  },

  tableCard: {
    marginTop: 25,
    background: "#fff",
    padding: 20,
    borderRadius: 12,
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  row: {
    transition: "0.2s",
  },

  center: {
    textAlign: "center",
    padding: "12px",
  },

  status: {
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  loading: { padding: 40 },
  error: { padding: 40, color: "red" },
};