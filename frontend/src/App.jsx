import { Routes, Route, Navigate } from "react-router-dom";

// Sidebars
import AdminSidebar from "./components/AdminSidebar";
import PatientSidebar from "./components/PatientSidebar";
import DoctorSidebar from "./components/DoctorSidebar";

// Admin Pages
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import Register from "./pages/Register"; // ✅ FIX ADDED
import Appointments from "./pages/Appointments";
import AdminProfile from "./pages/AdminProfile";
import AddDoctor from "./pages/AddDoctor";
import LiveQueue from "./pages/LiveQueue";

// Patient Pages
import PatientDashboard from "./patient/Dashboard";
import PatientDoctors from "./patient/Doctors";
import DoctorDetail from "./patient/DoctorDetail";
import BookAppointment from "./patient/BookAppointment";
import PatientAppointments from "./patient/Appointments";
import Queue from "./patient/Queue";
import PatientProfile from "./patient/Profile";

// Doctor Pages
import DoctorDashboard from "./doctor/Dashboard";
import DoctorQueue from "./doctor/Queue";
import DoctorProfile from "./doctor/Profile";

/* -------------------------
   AUTH WRAPPER
--------------------------*/
function RequireAuth({ children }) {
  const isAuth = !!localStorage.getItem("token");
  return isAuth ? children : <Navigate to="/login" replace />;
}

/* -------------------------
   PUBLIC ROUTE
--------------------------*/
function PublicRoute({ children }) {
  const isAuth = !!localStorage.getItem("token");
  return !isAuth ? children : <Navigate to="/" replace />;
}

/* -------------------------
   LAYOUT WRAPPER
--------------------------*/
function Layout({ children }) {
  const role = localStorage.getItem("role");
  const isAuth = !!localStorage.getItem("token");

  const isPatient = role === "patient";
  const isDoctor = role === "doctor";

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#F3F4F6",
      }}
    >
      {isAuth &&
        (isPatient ? (
          <PatientSidebar />
        ) : isDoctor ? (
          <DoctorSidebar />
        ) : (
          <AdminSidebar />
        ))}

      <main style={{ flex: 1, padding: "30px", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>

      {/* LOGIN */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      {/* REGISTER ✅ FIXED */}
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* APP */}
      <Route
        path="/*"
        element={
          <RequireAuth>
            <Layout>
              <Routes>

                {/* ADMIN */}
                <Route path="/" element={<Dashboard />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/patients/:id" element={<PatientDetails />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/doctors/new" element={<AddDoctor />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/profile" element={<AdminProfile />} />
                <Route path="/queue" element={<LiveQueue />} />

                {/* PATIENT */}
                <Route path="/patient/dashboard" element={<PatientDashboard />} />
                <Route path="/patient/doctors" element={<PatientDoctors />} />
                <Route path="/patient/doctors/:id" element={<DoctorDetail />} />
                <Route path="/patient/book/:doctorId" element={<BookAppointment />} />
                <Route path="/patient/appointments" element={<PatientAppointments />} />
                <Route path="/patient/queue" element={<Queue />} />
                <Route path="/patient/profile" element={<PatientProfile />} />

                {/* DOCTOR */}
                <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
                <Route path="/doctor/queue" element={<DoctorQueue />} />
                <Route path="/doctor/profile" element={<DoctorProfile />} />

                {/* FALLBACK */}
                <Route
                  path="*"
                  element={
                    localStorage.getItem("role") === "patient" ? (
                      <Navigate to="/patient/dashboard" replace />
                    ) : localStorage.getItem("role") === "doctor" ? (
                      <Navigate to="/doctor/dashboard" replace />
                    ) : (
                      <Navigate to="/" replace />
                    )
                  }
                />

              </Routes>
            </Layout>
          </RequireAuth>
        }
      />
    </Routes>
  );
}