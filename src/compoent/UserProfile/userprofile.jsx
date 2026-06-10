"use client";

import React, {
  useEffect,
  useState,
} from "react";
import axios from "axios";
import {
  ToastContainer,
  toast,
} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "../../Layout/Layout";

const API_URL =
  "http://localhost:5016/api/auth";

export default function ProfilePage() {
  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      mobileNumber: "",
      higherEducation: "",
      city: "",
      dob: "",
    });

  // =========================================
  // LOAD USER DATA
  // =========================================

  useEffect(() => {
    const userData = JSON.parse(
      localStorage.getItem("user")
    );

    if (userData) {
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        mobileNumber:
          userData.mobileNumber || "",
        higherEducation:
          userData.higherEducation ||
          "",
        city: userData.city || "",
        dob: userData.dob
          ? userData.dob.split("T")[0]
          : "",
      });
    }
  }, []);

  // =========================================
  // HANDLE CHANGE
  // =========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // =========================================
  // VALIDATION
  // =========================================

  const validateForm = () => {
    const {
      name,
      email,
      mobileNumber,
      higherEducation,
      city,
      dob,
    } = formData;

    if (!name.trim()) {
      toast.error(
        "Name is required"
      );
      return false;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error(
        "Enter valid email"
      );
      return false;
    }

    const mobileRegex =
      /^[0-9]{10}$/;

    if (
      mobileNumber &&
      !mobileRegex.test(
        mobileNumber
      )
    ) {
      toast.error(
        "Mobile number must be 10 digits"
      );
      return false;
    }

    if (
      !higherEducation.trim()
    ) {
      toast.error(
        "Higher education is required"
      );
      return false;
    }

    if (!city.trim()) {
      toast.error(
        "City is required"
      );
      return false;
    }

    if (!dob) {
      toast.error(
        "Date of Birth is required"
      );
      return false;
    }

    return true;
  };

  // =========================================
  // UPDATE PROFILE
  // =========================================

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const token =
        localStorage.getItem(
          "token"
        );

      const res =
        await axios.put(
          `${API_URL}/update-profile`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      localStorage.setItem(
        "user",
        JSON.stringify(
          res.data.user
        )
      );

      toast.success(
        "Profile updated successfully"
      );
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div
        style={styles.container}
      >
        <ToastContainer />

        <div style={styles.card}>
          <h2
            style={styles.heading}
          >
            User Profile
          </h2>

       <form onSubmit={handleSubmit} style={styles.form}>
            {/* NAME */}
           <div style={styles.formGrid}>
  {/* NAME */}
  <div style={styles.formGroup}>
    <label>Full Name</label>
    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      value={formData.name}
      onChange={handleChange}
      style={styles.input}
    />
  </div>

  {/* EMAIL */}
  <div style={styles.formGroup}>
    <label>Email Address</label>
    <input
      type="email"
      name="email"
      value={formData.email}
      disabled
      style={{
        ...styles.input,
        background: "#f3f4f6",
      }}
    />
  </div>

  {/* MOBILE */}
  <div style={styles.formGroup}>
    <label>Mobile Number</label>
    <input
      type="text"
      name="mobileNumber"
      placeholder="Enter mobile number"
      value={formData.mobileNumber}
      onChange={handleChange}
      style={styles.input}
    />
  </div>

  {/* EDUCATION */}
  <div style={styles.formGroup}>
    <label>Higher Education</label>
    <input
      type="text"
      name="higherEducation"
      placeholder="Enter qualification"
      value={formData.higherEducation}
      onChange={handleChange}
      style={styles.input}
    />
  </div>

  {/* CITY */}
  <div style={styles.formGroup}>
    <label>City</label>
    <input
      type="text"
      name="city"
      placeholder="Enter city"
      value={formData.city}
      onChange={handleChange}
      style={styles.input}
    />
  </div>

  {/* DOB */}
  <div style={styles.formGroup}>
    <label>Date of Birth</label>
    <input
      type="date"
      name="dob"
      value={formData.dob}
      onChange={handleChange}
      style={styles.input}
    />
  </div>
</div>

<button
  type="submit"
  disabled={loading}
  style={styles.button}
>
  {loading ? "Updating..." : "Update Profile"}
</button>

          
          </form>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "900px",
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow:
      "0 8px 25px rgba(0,0,0,0.08)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#111827",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
  },

  input: {
    marginTop: "6px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "25px",
  },
};