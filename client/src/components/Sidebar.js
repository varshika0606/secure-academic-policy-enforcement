import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="mb-4">Policy System</h4>

      {user?.role === "admin" && (
        <>
          <Link to="/admin" className="d-block text-white mb-2 text-decoration-none">
            Dashboard
          </Link>
          <Link to="/manage-violations" className="d-block text-white mb-2 text-decoration-none">
            Manage Violations
          </Link>
        </>
      )}

      {user?.role === "faculty" && (
        <>
          <Link to="/faculty" className="d-block text-white mb-2 text-decoration-none">
            Dashboard
          </Link>
          <Link to="/report" className="d-block text-white mb-2 text-decoration-none">
            Report Violation
          </Link>
        </>
      )}

      {user?.role === "student" && (
        <>
          <Link to="/student" className="d-block text-white mb-2 text-decoration-none">
            Dashboard
          </Link>
          <Link to="/my-violations" className="d-block text-white mb-2 text-decoration-none">
            My Violations
          </Link>
        </>
      )}
    </div>
  );
};

export default Sidebar;
