import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/doctors/dashboard/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>👨‍⚕️ Doctor Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <Card
          title="Today's Appointments"
          value={data.totalAppointments}
        />

        <Card
          title="Completed"
          value={data.completed}
        />

        <Card
          title="Remaining"
          value={data.remaining}
        />
      </div>

      <div
        style={{
          background: "white",
          marginTop: "30px",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <h2>Current Patient</h2>

        {data.currentPatient ? (
          <>
            <p>
              <strong>Token:</strong>{" "}
              {data.currentPatient.tokenNumber}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {data.currentPatient.patientId?.name}
            </p>
          </>
        ) : (
          <p>No patient currently in consultation.</p>
        )}
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}