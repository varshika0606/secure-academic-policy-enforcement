import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [violations, setViolations] = useState([]);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setStudent(userData);
    fetchViolations();
  }, []);

  const fetchViolations = async () => {
    try {
      const res = await API.get("/violations/my");
      setViolations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const respond = async (id) => {
    const response = prompt("Enter your response:");
    if (!response) return;

    try {
      await API.put(`/violations/${id}/respond`, { response });
      alert("Response submitted successfully");
      fetchViolations();
    } catch (err) {
      alert("Error submitting response");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Counts
  const total = violations.length;
  const approved = violations.filter(v => v.status === "Approved").length;
  const rejected = violations.filter(v => v.status === "Rejected").length;
  const pending = violations.filter(v => v.status === "Pending").length;

  const s = {
    bg: {
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
      padding: "30px",
      color: "white",
      fontFamily: "Segoe UI",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "22px 30px",
      borderRadius: "18px",
      background: "rgba(255,255,255,0.12)",
      marginBottom: "40px",
    },
    btn: {
      padding: "10px 20px",
      borderRadius: "25px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      background: "#00d4ff",
      color: "black",
    },
    logoutBtn: {
      padding: "10px 20px",
      borderRadius: "25px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      background: "#ff4b5c",
      color: "white",
    },
    card: {
      background: "rgba(255,255,255,0.12)",
      padding: "30px",
      borderRadius: "20px",
      marginBottom: "30px",
    },
    statsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },
    statCard: {
      background: "rgba(255,255,255,0.15)",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "10px",
    },
    thtd: {
      padding: "14px",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
      textAlign: "left",
    }
  };

  return (
    <div style={s.bg}>

      {/* HEADER */}
      <div style={s.header}>
        <h2>Student Dashboard</h2>
        <button style={s.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* WELCOME CARD */}
      <div style={s.card}>
        <h3>Welcome, {student?.name} 👋</h3>
        <p><strong>Email:</strong> {student?.email}</p>
        <p><strong>Department:</strong> {student?.department || "N/A"}</p>
      </div>

      {/* STATS */}
      <div style={s.statsRow}>
        <div style={s.statCard}>
          <h4>{total}</h4>
          <p>Total</p>
        </div>
        <div style={s.statCard}>
          <h4>{pending}</h4>
          <p>Pending</p>
        </div>
        <div style={s.statCard}>
          <h4>{approved}</h4>
          <p>Approved</p>
        </div>
        <div style={s.statCard}>
          <h4>{rejected}</h4>
          <p>Rejected</p>
        </div>
      </div>

      {/* VIOLATIONS TABLE */}
      <div style={s.card}>
        <h3>My Violations</h3>

        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.thtd}>Description</th>
              <th style={s.thtd}>Status</th>
              <th style={s.thtd}>Respond</th>
            </tr>
          </thead>
          <tbody>
            {violations.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: "center", padding: "20px" }}>
                  No violations found
                </td>
              </tr>
            ) : (
              violations.map((v) => (
                <tr key={v._id}>
                  <td style={s.thtd}>{v.description}</td>
                  <td style={s.thtd}>{v.status}</td>
                  <td style={s.thtd}>
                    {v.status === "Pending" ? (
                      <button
                        style={s.btn}
                        onClick={() => respond(v._id)}
                      >
                        Respond
                      </button>
                    ) : (
                      <span style={{ opacity: 0.6 }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default StudentDashboard;
