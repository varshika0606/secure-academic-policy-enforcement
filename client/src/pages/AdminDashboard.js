import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [violations, setViolations] = useState([]);

  const [formData, setFormData] = useState({
    role: "student",
    userId: "",
    name: "",
    department: "",
    email: "",
    password: "",
  });

  const [policyData, setPolicyData] = useState({
    code: "",
    title: "",
    description: "",
    category: "Academic",
  });

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const fetchViolations = async () => {
    try {
      const res = await API.get("/violations");
      setViolations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchViolations();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/violations/${id}/status`, { status });
      fetchViolations();
    } catch (err) {
      console.log(err);
    }
  };

  const addUser = async (e) => {
    e.preventDefault();

    const payload = {
      role: formData.role,
      name: formData.name,
      department: formData.department,
      email: formData.email,
      password: formData.password,
      studentId: formData.role === "student" ? formData.userId : "",
      facultyId: formData.role === "faculty" ? formData.userId : "",
    };

    try {
      await API.post("/admin/add-user", payload);
      alert("User Added Successfully");
      setShowModal(false);
    } catch {
      alert("Error adding user");
    }
  };

  const createPolicy = async (e) => {
    e.preventDefault();
    try {
      await API.post("/policies", policyData);
      alert("Policy Created Successfully");
      setShowPolicyModal(false);
      setPolicyData({
        code: "",
        title: "",
        description: "",
        category: "Academic",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Error creating policy");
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
      padding: "8px 16px",
      borderRadius: "20px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      marginRight: "8px",
    },
    card: {
      maxWidth: "1100px",
      margin: "auto",
      padding: "30px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.15)",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "15px",
    },
    thtd: {
      padding: "12px",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
      textAlign: "center",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    modal: {
      background: "#1e2a38",
      padding: "30px",
      borderRadius: "15px",
      width: "400px",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "8px",
      border: "none",
    },
  };

  return (
    <div style={s.bg}>
      <div style={s.header}>
        <h2>Admin Dashboard</h2>
        <div>
          <button
            style={{ ...s.btn, background: "#00d4ff" }}
            onClick={() => setShowModal(true)}
          >
            + Add User
          </button>

          <button
            style={{ ...s.btn, background: "#00ff9d" }}
            onClick={() => setShowPolicyModal(true)}
          >
            + Add Policy
          </button>

          {/* ✅ MANAGE USERS */}
          <button
            style={{ ...s.btn, background: "#ffaa00" }}
            onClick={() => navigate("/admin/users")}
          >
            Manage Users
          </button>

          {/* ✅ MANAGE POLICIES */}
          <button
            style={{ ...s.btn, background: "#ff66cc", color: "white" }}
            onClick={() => navigate("/admin/policies")}
          >
            Manage Policies
          </button>

          <button
            style={{ ...s.btn, background: "#0088cc", color: "white" }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={s.card}>
        <h3>Violations</h3>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.thtd}>Student</th>
              <th style={s.thtd}>Description</th>
              <th style={s.thtd}>Status</th>
              <th style={s.thtd}>Action</th>
            </tr>
          </thead>
          <tbody>
            {violations.map((v) => (
              <tr key={v._id}>
                <td style={s.thtd}>{v.student?.name}</td>
                <td style={s.thtd}>{v.description}</td>
                <td style={s.thtd}>{v.status}</td>
                <td style={s.thtd}>
                  <button
                    style={{ ...s.btn, background: "#00ff9d" }}
                    onClick={() => updateStatus(v._id, "Approved")}
                  >
                    Approve
                  </button>
                  <button
                    style={{ ...s.btn, background: "#ff4b5c", color: "white" }}
                    onClick={() => updateStatus(v._id, "Rejected")}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* USER MODAL and POLICY MODAL unchanged below */}
      {showModal && (
        <div style={s.modalOverlay}>
          <div style={s.modal}>
            <h3>Add User</h3>
            <form onSubmit={addUser}>
              <select
                style={s.input}
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
              >
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
              </select>

              <input
                style={s.input}
                placeholder={
                  formData.role === "student" ? "Student ID" : "Faculty ID"
                }
                required
                value={formData.userId}
                onChange={(e) =>
                  setFormData({ ...formData, userId: e.target.value })
                }
              />

              <input
                style={s.input}
                placeholder="Name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                style={s.input}
                placeholder="Department"
                required
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
              />

              <input
                style={s.input}
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <input
                style={s.input}
                type="password"
                placeholder="Password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />

              <button
                type="submit"
                style={{ ...s.btn, background: "#00d4ff", width: "100%" }}
              >
                Add User
              </button>
            </form>
          </div>
        </div>
      )}

      {showPolicyModal && (
        <div style={s.modalOverlay}>
          <div style={s.modal}>
            <h3>Create Policy</h3>
            <form onSubmit={createPolicy}>
              <input
                style={s.input}
                placeholder="Policy Code"
                required
                value={policyData.code}
                onChange={(e) =>
                  setPolicyData({ ...policyData, code: e.target.value })
                }
              />
              <input
                style={s.input}
                placeholder="Policy Title"
                required
                value={policyData.title}
                onChange={(e) =>
                  setPolicyData({ ...policyData, title: e.target.value })
                }
              />
              <input
                style={s.input}
                placeholder="Description"
                required
                value={policyData.description}
                onChange={(e) =>
                  setPolicyData({ ...policyData, description: e.target.value })
                }
              />
              <button
                type="submit"
                style={{ ...s.btn, background: "#00ff9d", width: "100%" }}
              >
                Create Policy
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
