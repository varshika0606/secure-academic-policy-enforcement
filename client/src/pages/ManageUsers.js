import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const ManageUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await API.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert("Error deleting user");
    }
  };

  const startEdit = (user) => {
    setEditUserId(user._id);
    setEditData({
      name: user.name,
      email: user.email,
      department: user.department,
      studentId: user.studentId || "",
      facultyId: user.facultyId || "",
    });
  };

  const cancelEdit = () => {
    setEditUserId(null);
    setEditData({});
  };

  const saveEdit = async (id) => {
    try {
      await API.put(`/admin/users/${id}`, editData);
      setEditUserId(null);
      fetchUsers();
    } catch (err) {
      alert("Error updating user");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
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
      padding: "6px 14px",
      borderRadius: "18px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      marginRight: "6px",
    },
    input: {
      padding: "6px",
      borderRadius: "8px",
      border: "none",
      width: "100%",
    },
    card: {
      maxWidth: "1200px",
      margin: "auto",
      padding: "40px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.15)",
      marginBottom: "30px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "15px",
    },
    thtd: {
      padding: "10px",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
      textAlign: "left",
    },
  };

  const renderTable = (data) => (
    <table style={s.table}>
      <thead>
        <tr>
          <th style={s.thtd}>Role</th>
          <th style={s.thtd}>ID</th>
          <th style={s.thtd}>Name</th>
          <th style={s.thtd}>Department</th>
          <th style={s.thtd}>Email</th>
          <th style={s.thtd}>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((u) => (
          <tr key={u._id}>
            <td style={s.thtd}>{u.role}</td>

            <td style={s.thtd}>
              {editUserId === u._id ? (
                <input
                  style={s.input}
                  value={
                    u.role === "student"
                      ? editData.studentId
                      : editData.facultyId
                  }
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      [u.role === "student"
                        ? "studentId"
                        : "facultyId"]: e.target.value,
                    })
                  }
                />
              ) : u.role === "student" ? (
                u.studentId
              ) : (
                u.facultyId
              )}
            </td>

            <td style={s.thtd}>
              {editUserId === u._id ? (
                <input
                  style={s.input}
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />
              ) : (
                u.name
              )}
            </td>

            <td style={s.thtd}>
              {editUserId === u._id ? (
                <input
                  style={s.input}
                  value={editData.department}
                  onChange={(e) =>
                    setEditData({ ...editData, department: e.target.value })
                  }
                />
              ) : (
                u.department
              )}
            </td>

            <td style={s.thtd}>
              {editUserId === u._id ? (
                <input
                  style={s.input}
                  value={editData.email}
                  onChange={(e) =>
                    setEditData({ ...editData, email: e.target.value })
                  }
                />
              ) : (
                u.email
              )}
            </td>

            <td style={s.thtd}>
              {editUserId === u._id ? (
                <>
                  <button
                    style={{ ...s.btn, background: "#00c851", color: "white" }}
                    onClick={() => saveEdit(u._id)}
                  >
                    Save
                  </button>
                  <button
                    style={{ ...s.btn, background: "#ffc107" }}
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    style={{ ...s.btn, background: "#0099ff", color: "white" }}
                    onClick={() => startEdit(u)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...s.btn, background: "#ff4b5c", color: "white" }}
                    onClick={() => deleteUser(u._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const students = users.filter((u) => u.role === "student");
  const faculty = users.filter((u) => u.role === "faculty");

  return (
    <div style={s.bg}>
      <div style={s.header}>
        <h2>Manage Users</h2>
        <div>
          <button
            style={{ ...s.btn, background: "#00d4ff" }}
            onClick={() => navigate("/admin")}
          >
            Back
          </button>
          <button
            style={{ ...s.btn, background: "#ff4b5c", color: "white" }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={s.card}>
        <h3>Students</h3>
        {renderTable(students)}
      </div>

      <div style={s.card}>
        <h3>Faculty</h3>
        {renderTable(faculty)}
      </div>
    </div>
  );
};

export default ManageUsers;
