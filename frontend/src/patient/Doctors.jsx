import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    let data = [...doctors];

    if (search) {
      data = data.filter((d) =>
        d.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (specialty) {
      data = data.filter((d) => d.specialty === specialty);
    }

    setFilteredDoctors(data);
  }, [search, specialty, doctors]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      const res = await API.get("/doctors");
      const data = res.data?.data || [];

      setDoctors(data);
      setFilteredDoctors(data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const specialties = [
    ...new Set(doctors.map((d) => d.specialty).filter(Boolean)),
  ];

  if (loading) {
    return <div style={styles.loading}>Loading doctors...</div>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Available Doctors</h1>
        <p style={styles.subtitle}>
          Find and book appointments with specialists
        </p>
      </div>

      {/* FILTERS */}
      <div style={styles.filterBox}>
        <input
          style={styles.input}
          placeholder="🔍 Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          style={styles.select}
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        >
          <option value="">All Specialties</option>
          {specialties.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* GRID */}
      <div style={styles.grid}>
        {filteredDoctors.length === 0 ? (
          <p>No doctors found</p>
        ) : (
          filteredDoctors.map((d) => (
            <div key={d._id} style={styles.card}>
              <div style={styles.avatar}>👨‍⚕️</div>

              <h3 style={styles.name}>{d.name}</h3>

              <span style={styles.badge}>
                {d.specialty || "General"}
              </span>

              <div style={styles.info}>
                <p>⏳ {d.experience} years experience</p>
                <p>💰 Rs {d.fee}</p>
              </div>

              <Link
                to={`/patient/doctors/${d._id}`}
                style={styles.button}
              >
                View Profile →
              </Link>
            </div>
          ))
        )}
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
    fontSize: "28px",
    margin: 0,
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    marginTop: "5px",
  },

  filterBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    background: "#fff",
  },

  select: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    background: "#fff",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "15px",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    transition: "0.2s",
  },

  avatar: {
    fontSize: "30px",
    marginBottom: "10px",
  },

  name: {
    margin: "5px 0",
    color: "#0f172a",
  },

  badge: {
    display: "inline-block",
    padding: "4px 10px",
    fontSize: "12px",
    borderRadius: "20px",
    background: "#dbeafe",
    color: "#1d4ed8",
    marginBottom: "10px",
  },

  info: {
    fontSize: "13px",
    color: "#475569",
    marginBottom: "12px",
  },

  button: {
    display: "inline-block",
    padding: "8px 12px",
    borderRadius: "8px",
    background: "#2563eb",
    color: "white",
    textDecoration: "none",
    fontSize: "13px",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },
};