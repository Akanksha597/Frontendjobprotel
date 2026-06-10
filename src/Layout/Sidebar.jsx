import {
  FaHome,
  FaUser,
  FaTimes,
  FaUsers,
  FaUserTie,
  FaAddressBook,
  FaEnvelope,
  FaComments
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

export default function UserSidebar({ isOpen, onClose }) {
  return (
    <div className={`sidebar ${isOpen ? "active" : ""}`}>

      <div className="sidebar-header">
        <div className="logo">Job Portal</div>
        <FaTimes className="close-btn" onClick={onClose} />
      </div>

      <ul className="menu">

        <NavLink to="/user-dashboard">
          {({ isActive }) => (
            <li className={isActive ? "active" : ""}>
              <div className="icon-box">
                <FaHome />
              </div>
              <span>Dashboard</span>
            </li>
          )}
        </NavLink>

        <NavLink to="/user-profile">
          {({ isActive }) => (
            <li className={isActive ? "active" : ""}>
              <div className="icon-box">
                <FaUser />
              </div>
              <span>Profile</span>
            </li>
          )}
        </NavLink>
        <NavLink to="/recent-jobs">
          {({ isActive }) => (
            <li className={isActive ? "active" : ""}>
              <div className="icon-box">
                <FaUser />
              </div>
              <span>Recently Viewed Jobs</span>
            </li>
          )}
        </NavLink>

       
      </ul>
    </div>
  );
}