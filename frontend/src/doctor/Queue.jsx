import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorQueue() {
  const [queue, setQueue] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchQueue();

    const interval = setInterval(() => {
      fetchQueue();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const fetchQueue = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/doctors/queue/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQueue(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const callNext = async () => {
    try {
      await axios.patch(
        "http://localhost:5000/api/doctors/queue/call-next",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchQueue();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to call next patient"
      );
    }
  };

  const markDone = async () => {
    try {
      if (!queue.currentPatient) {
        return;
      }

      await axios.patch(
        `http://localhost:5000/api/doctors/appointments/${queue.currentPatient._id}/done`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchQueue();
    } catch (error) {
      console.log(error);
    }
  };

  if (!queue) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>⏳ Doctor Queue</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={callNext}
          style={buttonStyle}
        >
          Call Next
        </button>

        <button
          onClick={markDone}
          style={{
            ...buttonStyle,
            background: "#16A34A",
          }}
        >
          Mark Done
        </button>
      </div>

      {/* CURRENT */}

      <div
        style={cardStyle}
      >
        <h2>Current Patient</h2>

        {queue.currentPatient ? (
          <>
            <p>
              <strong>Token:</strong>{" "}
              {queue.currentPatient.tokenNumber}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {
                queue.currentPatient.patientId
                  ?.name
              }
            </p>
          </>
        ) : (
          <p>No patient in progress</p>
        )}
      </div>

      {/* WAITING */}

      <div
        style={cardStyle}
      >
        <h2>Waiting Queue</h2>

        {queue.waiting.length === 0 ? (
          <p>No waiting patients</p>
        ) : (
          queue.waiting.map((item) => (
            <div
              key={item._id}
              style={rowStyle}
            >
              <span>
                {item.tokenNumber}
              </span>

              <span>
                {item.patientId?.name}
              </span>
            </div>
          ))
        )}
      </div>

      {/* COMPLETED */}

      <div
        style={cardStyle}
      >
        <h2>Completed Patients</h2>

        {queue.completed.length === 0 ? (
          <p>No completed patients</p>
        ) : (
          queue.completed.map((item) => (
            <div
              key={item._id}
              style={rowStyle}
            >
              <span>
                {item.tokenNumber}
              </span>

              <span>
                {item.patientId?.name}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "10px",
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "25px",
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 0",
  borderBottom: "1px solid #E5E7EB",
};