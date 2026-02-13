import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const FacultyDashboard = () => {
  const navigate = useNavigate();

  const [violations, setViolations] = useState([]);
  const [activeTab, setActiveTab] = useState("report");

  const [formData, setFormData] = useState({
    studentId: "",
    policyCode: "",
    description: "",
    evidence: "",
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const fetchViolations = async () => {
    try {
      const res = await API.get("/violations/faculty");
      setViolations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchViolations();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitViolation = async (e) => {
    e.preventDefault();

    try {
      await API.post("/violations", formData);

      setFormData({
        studentId: "",
        policyCode: "",
        description: "",
        evidence: "",
      });

      fetchViolations();
      setActiveTab("list");
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting violation");
    }
  };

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
      marginLeft: "10px",
      fontWeight: "600",
    },
    card: {
      maxWidth: "900px",
      margin: "auto",
      padding: "45px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.15)",
    },
    input: {
      width: "100%",
      padding: "16px 18px",
      borderRadius: "14px",
      border: "none",
      fontSize: "15px",
      marginBottom: "28px",
    },
    textarea: {
      width: "100%",
      padding: "18px",
      borderRadius: "14px",
      border: "none",
      fontSize: "15px",
      minHeight: "140px",
      marginBottom: "28px",
    },
    submit: {
      width: "100%",
      padding: "16px",
      borderRadius: "35px",
      border: "none",
      fontSize: "16px",
      fontWeight: "bold",
      background: "linear-gradient(135deg,#00d4ff,#00ffb3)",
      cursor: "pointer",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
    },
    thtd: {
      padding: "14px",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
    },
  };

  return (
    <div style={s.bg}>
      <div style={s.header}>
        <h2>Faculty Dashboard</h2>
        <div>
          <button
            style={{ ...s.btn, background: "#00d4ff" }}
            onClick={() => setActiveTab("report")}
          >
            Report Violation
          </button>
          <button
            style={{ ...s.btn, background: "#777", color: "white" }}
            onClick={() => setActiveTab("list")}
          >
            My Violations
          </button>
          <button
            style={{ ...s.btn, background: "#0088cc", color: "white" }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {activeTab === "report" && (
        <div style={s.card}>
          <h3>Report a Violation</h3>

          <form onSubmit={submitViolation}>
            <input
              style={s.input}
              name="studentId"
              placeholder="Student ID"
              value={formData.studentId}
              onChange={handleChange}
              required
            />

            {/* ✅ MANUAL POLICY CODE INPUT */}
            <input
              style={s.input}
              name="policyCode"
              placeholder="Enter Policy Code (Eg: POL001)"
              value={formData.policyCode}
              onChange={handleChange}
              required
            />

            <textarea
              style={s.textarea}
              name="description"
              placeholder="Describe the violation..."
              value={formData.description}
              onChange={handleChange}
              required
            />

            <input
              style={s.input}
              name="evidence"
              placeholder="Evidence (optional)"
              value={formData.evidence}
              onChange={handleChange}
            />

            <button type="submit" style={s.submit}>
              Submit Violation
            </button>
          </form>
        </div>
      )}

      {activeTab === "list" && (
        <div style={s.card}>
          <h3>My Reported Violations</h3>

          {violations.length === 0 ? (
            <p>No violations yet.</p>
          ) : (
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.thtd}>Student</th>
                  <th style={s.thtd}>Policy</th>
                  <th style={s.thtd}>Description</th>
                  <th style={s.thtd}>Status</th>
                </tr>
              </thead>
              <tbody>
                {violations.map((v) => (
                  <tr key={v._id}>
                    <td style={s.thtd}>{v.student?.name || "N/A"}</td>
                    <td style={s.thtd}>
                      {v.policy?.code} - {v.policy?.title}
                    </td>
                    <td style={s.thtd}>{v.description}</td>
                    <td style={s.thtd}>{v.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default FacultyDashboard;
