import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setLoading(true);

      const res = await API.get("/admin/patients");

      console.log("PATIENT RESPONSE:", res.data);

      setPatients(res.data?.data || []);
    } catch (error) {
      console.error("Failed to load patients:", error);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>Patients Management</h1>
        <p style={styles.subtitle}>
          View and manage registered hospital patients
        </p>
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔍 Search patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* LOADING */}
      {loading ? (
        <div style={styles.loading}>Loading patients...</div>
      ) : (
        <div style={styles.card}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.thCenter}>Role</th>
                <th style={styles.thCenter}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan="4" style={styles.empty}>
                    No patients found
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr key={patient._id} style={styles.row}>
                    <td style={styles.td}>
                      {patient.name || "N/A"}
                    </td>

                    <td style={styles.td}>
                      {patient.email || "N/A"}
                    </td>

                    <td style={styles.tdCenter}>
                      <span style={styles.role}>
                        {patient.role || "N/A"}
                      </span>
                    </td>

                    <td style={styles.tdCenter}>
                      <Link
                        to={`/patients/${patient._id}`}
                        style={styles.link}
                      >
                        View Details →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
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
    marginBottom: "15px",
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

  search: {
    padding: "10px 12px",
    width: "300px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    outline: "none",
    marginBottom: "15px",
    background: "#fff",
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    padding: "14px 12px",
    fontSize: "13px",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },

  thCenter: {
    textAlign: "center",
    padding: "14px 12px",
    fontSize: "13px",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },

  td: {
    padding: "16px 12px",
    borderBottom: "1px solid #f1f5f9",
    color: "#0f172a",
    fontSize: "14px",
  },

  tdCenter: {
    padding: "16px 12px",
    borderBottom: "1px solid #f1f5f9",
    textAlign: "center",
    verticalAlign: "middle",
    fontSize: "14px",
  },

  row: {
    transition: "0.2s",
  },

  role: {
    padding: "4px 10px",
    background: "#dbeafe",
    color: "#1d4ed8",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  link: {
    color: "#2563eb",
    fontWeight: "bold",
    textDecoration: "none",
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#64748b",
  },

  loading: {
    padding: "30px",
    color: "#0f172a",
  },
};