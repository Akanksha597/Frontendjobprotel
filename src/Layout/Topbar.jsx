import { FaBars, FaBell } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import "./Layout.css"; // create this
import { Link } from "react-router-dom";

export default function Topbar({ toggleSidebar }) {

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    window.location.href = "/";
  };

  return (
    <div className="topbar">

      <div className="left">
        <FaBars className="menu-icon mobile-toggle" onClick={toggleSidebar} />
      </div>

      <div className="right">
        <FaBell className="icon" />

        {/* PROFILE */}
        <div className="profile-container" ref={dropdownRef}>
          <div
            className="profile-circle"
            onClick={() => setOpen(!open)}
          >
            {user?.name?.charAt(0) || "U"}
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="dropdown">
              <div className="dropdown-header">
                <span
                  className="close-icon"
                  onClick={() => setOpen(false)}
                >
                  ×
                </span>

                <div className="avatar">
                  {user?.name?.charAt(0) || "U"}
                </div>

                <h4>{user?.name || "User"}</h4>
                <p>{user?.email || "email@gmail.com"}</p>
              </div>

              <div className="dropdown-actions">
                <Link to="/my-profile">
                  <button className="account-btn">My Account</button>
                </Link>
                <button className="logout-btn" onClick={handleLogout}>
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}