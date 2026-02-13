import React from "react";

const AdminNavbar = () => {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={styles.nav}>
      <h3>Admin Dashboard</h3>
      <button onClick={logout} style={styles.btn}>Logout</button>
    </div>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#222",
    color: "#fff"
  },
  btn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "8px 15px",
    cursor: "pointer"
  }
};

export default AdminNavbar;
