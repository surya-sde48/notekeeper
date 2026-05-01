import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <span style={{ fontSize: "1.5rem" }}>🔐</span>
          <span>Notekeeper</span>
        </div>
        <div className="nav-actions">
          <span className="user-chip">👤 {user?.username}</span>
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}