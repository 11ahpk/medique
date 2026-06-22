import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingDoctor, setFetchingDoctor] = useState(true);

  useEffect(() => {
    fetchDoctor();
  }, []);

  // ========================
  // GET DOCTOR DATA (FIXED)
  // ========================
  const fetchDoctor = async () => {
    try {
      setFetchingDoctor(true);

      const res = await axios.get(
        `http://localhost:5000/api/doctors/${doctorId}`
      );

      // ✅ FIX: correct backend structure
      setDoctor(res.data?.data || null);

    } catch (error) {
      console.log(error);
      setDoctor(null);
    } finally {
      setFetchingDoctor(false);
    }
  };

  // ========================
  // BOOK APPOINTMENT
  // ========================
  const handleBooking = async () => {
    if (!appointmentDate || !timeSlot) {
      alert("Please select date and time slot");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        {
          doctorId,
          appointmentDate,
          timeSlot,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message || "Appointment booked successfully");
      navigate("/patient/appointments");

    } catch (error) {
      alert(
        error?.response?.data?.message || "Booking failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // LOADING STATE
  // ========================
  if (fetchingDoctor) {
    return <div style={styles.loading}>Loading doctor...</div>;
  }

  if (!doctor) {
    return <div style={styles.loading}>Doctor not found</div>;
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>Book Appointment</h1>
        <p style={styles.subtitle}>
          Schedule your visit with {doctor.name}
        </p>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        <h2 style={styles.name}>👨‍⚕️ {doctor.name}</h2>
        <p style={styles.info}>
          {doctor.specialty} • Fee Rs {doctor.fee}
        </p>

        {/* FORM */}
        <div style={styles.form}>
          {/* DATE */}
          <div style={styles.field}>
            <label style={styles.label}>Select Date</label>
            <input
              type="date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              style={styles.input}
            />
          </div>

          {/* TIME SLOT */}
          <div style={styles.field}>
            <label style={styles.label}>Select Time Slot</label>

            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              style={styles.input}
            >
              <option value="">Select Slot</option>

              {/* ✅ FIX: safe rendering */}
              {doctor?.timeSlots?.length > 0 ? (
                doctor.timeSlots.map((slot, index) => (
                  <option key={index} value={slot}>
                    {slot}
                  </option>
                ))
              ) : (
                <option disabled>No slots available</option>
              )}
            </select>
          </div>

          {/* BUTTON */}
          <button
            onClick={handleBooking}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Booking..." : "Confirm Appointment →"}
          </button>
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

  name: {
    margin: "0 0 5px 0",
    color: "#0f172a",
  },

  info: {
    color: "#64748b",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    color: "#334155",
  },

  input: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    outline: "none",
    background: "#fff",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
  },

  loading: {
    padding: "40px",
    color: "#0f172a",
  },
};