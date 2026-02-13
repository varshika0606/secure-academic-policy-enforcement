import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const ManagePolicies = () => {
  const navigate = useNavigate();
  const [policies, setPolicies] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    code: "",
    title: "",
    description: "",
    category: "",
  });

  const fetchPolicies = async () => {
    try {
      const res = await API.get("/policies/all");
      setPolicies(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  const deletePolicy = async (mongoId) => {
    if (!window.confirm("Delete this policy?")) return;
    try {
      await API.delete(`/policies/${mongoId}`);
      fetchPolicies();
    } catch (err) {
      alert("Error deleting policy");
    }
  };

  const startEdit = (policy) => {
    setEditId(policy._id);
    setEditData({
      code: policy.code,
      title: policy.title,
      description: policy.description,
      category: policy.category,
    });
  };

  const cancelEdit = () => {
    setEditId(null);
  };

  const saveEdit = async (mongoId) => {
    try {
      await API.put(`/policies/${mongoId}`, editData);
      setEditId(null);
      fetchPolicies();
    } catch (err) {
      console.log(err);
      alert("Error updating policy");
    }
  };

  const s = {
    bg: {
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
      padding: "30px",
      color: "white",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "30px",
    },
    btn: {
      padding: "6px 14px",
      borderRadius: "18px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      marginRight: "6px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    thtd: {
      padding: "10px",
      borderBottom: "1px solid rgba(255,255,255,0.2)",
    },
    input: {
      padding: "6px",
      borderRadius: "8px",
      border: "none",
      width: "100%",
    },
  };

  return (
    <div style={s.bg}>
      <div style={s.header}>
        <h2>Manage Policies</h2>
        <button
          style={{ ...s.btn, background: "#00d4ff" }}
          onClick={() => navigate("/admin")}
        >
          Back
        </button>
      </div>

      <table style={s.table}>
        <thead>
          <tr>
            <th style={s.thtd}>Policy Code</th>
            <th style={s.thtd}>Title</th>
            <th style={s.thtd}>Description</th>
            <th style={s.thtd}>Category</th>
            <th style={s.thtd}>Action</th>
          </tr>
        </thead>
        <tbody>
          {policies.map((p) => (
            <tr key={p._id}>
              <td style={s.thtd}>
                {editId === p._id ? (
                  <input
                    style={s.input}
                    value={editData.code}
                    onChange={(e) =>
                      setEditData({ ...editData, code: e.target.value })
                    }
                  />
                ) : (
                  p.code
                )}
              </td>

              <td style={s.thtd}>
                {editId === p._id ? (
                  <input
                    style={s.input}
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />
                ) : (
                  p.title
                )}
              </td>

              <td style={s.thtd}>
                {editId === p._id ? (
                  <input
                    style={s.input}
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                  />
                ) : (
                  p.description
                )}
              </td>

              <td style={s.thtd}>
                {editId === p._id ? (
                  <input
                    style={s.input}
                    value={editData.category}
                    onChange={(e) =>
                      setEditData({ ...editData, category: e.target.value })
                    }
                  />
                ) : (
                  p.category
                )}
              </td>

              <td style={s.thtd}>
                {editId === p._id ? (
                  <>
                    <button
                      style={{ ...s.btn, background: "#00c851", color: "white" }}
                      onClick={() => saveEdit(p._id)}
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
                      onClick={() => startEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...s.btn, background: "#ff4b5c", color: "white" }}
                      onClick={() => deletePolicy(p._id)}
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
    </div>
  );
};

export default ManagePolicies;
