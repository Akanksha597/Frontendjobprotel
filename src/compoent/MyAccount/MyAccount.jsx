import React, { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaUserShield,
  FaEdit,
} from "react-icons/fa";
import Layout from "../../Layout/Layout";
import "./MyProfile.css";
import { Link } from "react-router-dom";

const MyProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) {
    return (
      <div className="profile-loader">
        <h2>No User Found</h2>
      </div>
    );
  }

  return (
    <>
    <Layout>
    <div className="profile-page">
      <div className="profile-card">

   

    

        {/* Header */}
        <div className="profile-header">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>

        {/* Details */}
        <div className="profile-details">

          <div className="detail-box">
            <FaEnvelope />
            <div>
              <span>Email</span>
              <h4>{user.email}</h4>
            </div>
          </div>

          <div className="detail-box">
            <FaPhone />
            <div>
              <span>Mobile</span>
              <h4>{user.mobileNumber || "N/A"}</h4>
            </div>
          </div>

          <div className="detail-box">
            <FaMapMarkerAlt />
            <div>
              <span>City</span>
              <h4>{user.city || "N/A"}</h4>
            </div>
          </div>

          <div className="detail-box">
            <FaGraduationCap />
            <div>
              <span>Education</span>
              <h4>{user.higherEducation || "N/A"}</h4>
            </div>
          </div>

          <div className="detail-box">
            <FaUserShield />
            <div>
              <span>Role</span>
              <h4>{user.role}</h4>
            </div>
          </div>

          <div className="detail-box">
            <FaUser />
            <div>
              <span>User ID</span>
              <h4>{user._id}</h4>
            </div>
          </div>

        </div>

        {/* Button */}
        
        <div className="btn-section">
            <Link to="/user-profile" className="edit-btn">
              <FaEdit />
              Edit Profile
            </Link>
        </div>

      </div>
    </div>
    </Layout>
    </>
  );
};

export default MyProfile;