import { NavLink, useNavigate } from "react-router-dom";

export default function DoctorSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    padding: "12px 16px",
    borderRadius: "10px",
    textDecoration: "none",
    color: "white",
    background: isActive ? "#2563EB" : "rgba(255,255,255,0.03)",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    transition: "0.2s",
    fontWeight: isActive ? "600" : "400",
    border: isActive ? "1px solid #3B82F6" : "1px solid transparent",
  });

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "25px 18px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* LOGO */}
      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ margin: 0, color: "#60A5FA" }}>
          🏥 MEDIQUE
        </h1>

        <p
          style={{
            color: "#94A3B8",
            fontSize: "13px",
          }}
        >
          Doctor Portal
        </p>
      </div>

      {/* MENU */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          flex: 1,
        }}
      >
        <NavLink
          to="/doctor/dashboard"
          style={linkStyle}
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/doctor/queue"
          style={linkStyle}
        >
          ⏳ Queue
        </NavLink>

        <NavLink
          to="/doctor/profile"
          style={linkStyle}
        >
          ⚙️ Profile
        </NavLink>
      </nav>

      {/* LOGOUT */}
      <button
        onClick={logout}
        style={{
          marginTop: "15px",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          background: "#EF4444",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        🚪 Logout
      </button>

      {/* FOOTER */}
      <div
        style={{
          marginTop: "20px",
          paddingTop: "15px",
          borderTop:
            "1px solid rgba(255,255,255,0.08)",
          color: "#94A3B8",
          fontSize: "12px",
        }}
      >
        MEDIQUE v1.0 • Doctor System
      </div>
    </div>
  );
}