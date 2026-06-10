"use client";

import React, { useState } from "react";
import axios from "axios";
import styles from "./AuthPage.module.css";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhoneAlt,
  FaArrowRight,
  FaKey,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const API_URL = "http://localhost:5016/api/auth";

export default function AuthPage() {
  const [view, setView] = useState("login");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [
    showResetConfirmPassword,
    setShowResetConfirmPassword,
  ] = useState(false);
  // =========================
  // PASSWORD SHOW / HIDE
  // =========================

  const [showPassword, setShowPassword] =
    useState(false);



  const [showLoginPassword, setShowLoginPassword] =
    useState(false);

  const [showResetPassword, setShowResetPassword] =
    useState(false);



  // =========================
  // LOGIN STATE
  // =========================

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (!validateEmail(registerData.email)) {
      return showToast(
        "Please enter valid email",
        "error"
      );
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/send-otp`,
        {
          email: registerData.email,
        }
      );

      showToast(
        "OTP sent to your email",
        "success"
      );

      setOtpSent(true);
    } catch (err) {
      showToast(
        err.response?.data?.message ||
        "Failed to send OTP",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };
  // =========================
  // REGISTER STATE
  // =========================

  const [registerData, setRegisterData] =
    useState({
      name: "",
      email: "",
      mobileNumber: "",
      password: "",
    });

  // =========================
  // FORGOT PASSWORD STATE
  // =========================

  const [forgotEmail, setForgotEmail] =
    useState("");

  // =========================
  // RESET PASSWORD STATE
  // =========================

  const [resetData, setResetData] =
    useState({
      email: forgotEmail,
      otp: "",
      newPassword: "",
      confirmPassword: "",
    });

  // =========================
  // TOAST MESSAGE
  // =========================

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "",
  });

  const showToast = (message, type) => {
    setToast({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setToast({
        show: false,
        message: "",
        type: "",
      });
    }, 3000);
  };

  // =========================
  // HANDLE INPUTS
  // =========================

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleResetChange = (e) => {
    setResetData({
      ...resetData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // VALIDATION
  // =========================

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validateMobile = (mobile) => {
    return /^[6-9]\d{9}$/.test(mobile);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  // =========================
  // LOGIN
  // =========================

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(loginData.email)) {
      return showToast("Please enter valid email", "error");
    }

    if (!loginData.password) {
      return showToast("Password is required", "error");
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/login`, loginData);

      console.log(res.data);

      // Save user + token
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      showToast("Login Successful", "success");

      // ✅ IMPORTANT: delay so toast is visible
      setTimeout(() => {
        navigate("/user-dashboard");
      }, 600);

    } catch (err) {
      showToast(
        err.response?.data?.message || "Login Failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };
  // =========================
  // REGISTER
  // =========================

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!otp) {
      return showToast(
        "Please enter OTP",
        "error"
      );
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/verify-otp-register`,
        {
          ...registerData,
          otp,
        }
      );

      showToast(
        "Registration Successful",
        "success"
      );

      setRegisterData({
        name: "",
        email: "",
        mobileNumber: "",
        password: "",
        confirmPassword: "",
      });

      setOtp("");
      setOtpSent(false);

      setTimeout(() => {
        setView("login");
      }, 1000);
    } catch (err) {
      showToast(
        err.response?.data?.message ||
        "Registration Failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FORGOT PASSWORD
  // =========================

  const handleForgotPassword = async (
    e
  ) => {
    e.preventDefault();

    if (!validateEmail(forgotEmail)) {
      return showToast(
        "Please enter valid email",
        "error"
      );
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/forgot-password`,
        {
          email: forgotEmail,
        }
      );

      showToast(
        "Reset token sent successfully",
        "success"
      );

      console.log(res.data);

      setView("reset");
    } catch (err) {
      showToast(
        err.response?.data?.message ||
        "Something went wrong",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // RESET PASSWORD
  // =========================

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!resetData.otp) {
  return showToast(
    "OTP is required",
    "error"
  );
}

    if (!resetData.newPassword) {
      return showToast(
        "New password is required",
        "error"
      );
    }

    if (
      resetData.newPassword !==
      resetData.confirmPassword
    ) {
      return showToast(
        "Passwords do not match",
        "error"
      );
    }

    try {
      setLoading(true);

     const res = await axios.post(
  `${API_URL}/reset-password`,
  {
    email: forgotEmail,
    otp: resetData.otp,
    newPassword:
      resetData.newPassword,
    confirmPassword:
      resetData.confirmPassword,
  }
);
      showToast(
        res.data.message ||
        "Password Reset Successful",
        "success"
      );

      setResetData({
        token: "",
        newPassword: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        setView("login");
      }, 1500);
    } catch (err) {
      showToast(
        err.response?.data?.message ||
        "Reset Failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      {/* TOAST */}
      {toast.show && (
        <div
          className={`${styles.toast} ${toast.type === "success"
              ? styles.successToast
              : styles.errorToast
            }`}
        >
          {toast.message}
        </div>
      )}

      {/* LEFT SIDE */}
      <div className={styles.leftSide}>
        <div className={styles.overlay}></div>

        <div className={styles.leftContent}>
          <h1>
            Build Your <span>Career</span>
          </h1>

          <p>
            Discover opportunities,
            connect with top companies
            and manage your professional
            future with our modern job
            portal platform.
          </p>

          <button
            onClick={() =>
              setView(
                view === "login"
                  ? "register"
                  : "login"
              )
            }
            className={styles.switchBtn}
          >
            {view === "login"
              ? "Create Account"
              : "Already Have Account"}

            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.rightSide}>
        <div className={styles.formBox}>
          {/* LOGIN */}
          {view === "login" && (
            <>
              <div className={styles.topHeading}>
                <h2>Welcome Back</h2>

                <p>
                  Login to continue your
                  journey
                </p>
              </div>

              <form
                onSubmit={handleLogin}
                className={styles.form}
              >
                <div
                  className={styles.inputGroup}
                >
                  <FaEnvelope />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={loginData.email}
                    onChange={
                      handleLoginChange
                    }
                  />
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaLock />

                  <input
                    type={
                      showLoginPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={
                      handleLoginChange
                    }
                  />

                  <span
                    className={
                      styles.eyeIcon
                    }
                    onClick={() =>
                      setShowLoginPassword(
                        !showLoginPassword
                      )
                    }
                  >
                    {showLoginPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </span>
                </div>

                <button
                  type="submit"
                  className={
                    styles.submitBtn
                  }
                  disabled={loading}
                >
                  {loading
                    ? "Please Wait..."
                    : "Login Now"}
                </button>

                <p
                  className={
                    styles.forgotText
                  }
                  onClick={() =>
                    setView("forgot")
                  }
                >
                  Forgot Password?
                </p>

                {/* MOBILE REGISTER */}
                <p
                  className={
                    styles.mobileSwitch
                  }
                >
                  Don't have account?{" "}
                  <span
                    onClick={() =>
                      setView("register")
                    }
                  >
                    Register
                  </span>


                </p>
              </form>
            </>
          )}

          {/* REGISTER */}
          {view === "register" && (
            <>
              <div className={styles.topHeading}>
                <h2>Create Account</h2>

                <p>
                  Register and start your
                  career
                </p>
              </div>

              <form
                onSubmit={handleRegister}
                className={styles.form}
              >
                <div
                  className={styles.inputGroup}
                >
                  <FaUser />

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={registerData.name}
                    onChange={
                      handleRegisterChange
                    }
                  />
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaEnvelope />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={registerData.email}
                    onChange={
                      handleRegisterChange
                    }
                  />
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaPhoneAlt />

                  <input
                    type="text"
                    name="mobileNumber"
                    placeholder="Mobile Number"
                    value={
                      registerData.mobileNumber
                    }
                    onChange={
                      handleRegisterChange
                    }
                  />
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaLock />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Password"
                    value={
                      registerData.password
                    }
                    onChange={
                      handleRegisterChange
                    }
                  />

                  <span
                    className={
                      styles.eyeIcon
                    }
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >
                    {showPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </span>
                </div>


                {otpSent && (
                  <div className={styles.inputGroup}>
                    <FaKey />

                    <input
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value)
                      }
                    />
                  </div>
                )}




                {!otpSent ? (
                  <button
                    type="button"
                    className={styles.submitBtn}
                    onClick={handleSendOTP}
                    disabled={loading}
                  >
                    {loading
                      ? "Sending OTP..."
                      : "Send OTP"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={loading}
                  >
                    {loading
                      ? "Verifying..."
                      : "Verify OTP & Register"}
                  </button>
                )}



                {/* MOBILE LOGIN */}
                <p
                  className={
                    styles.mobileSwitch
                  }
                >
                  Already have account?{" "}
                  <span
                    onClick={() =>
                      setView("login")
                    }
                  >
                    Login
                  </span>
                </p>
              </form>
            </>
          )}

          {/* FORGOT PASSWORD */}
          {view === "forgot" && (
            <>
              <div className={styles.topHeading}>
                <h2>Forgot Password</h2>

                <p>
                  Enter your registered
                  email
                </p>
              </div>

              <form
                onSubmit={
                  handleForgotPassword
                }
                className={styles.form}
              >
                <div
                  className={styles.inputGroup}
                >
                  <FaEnvelope />

                  <input
                    type="email"
                    placeholder="Enter Email"
                    value={forgotEmail}
                    onChange={(e) =>
                      setForgotEmail(
                        e.target.value
                      )
                    }
                  />
                </div>

                <button
                  type="submit"
                  className={
                    styles.submitBtn
                  }
                  disabled={loading}
                >
                  {loading
                    ? "Sending..."
                    : "Send Reset Token"}
                </button>

                <p
                  className={
                    styles.mobileSwitch
                  }
                  onClick={() =>
                    setView("login")
                  }
                >
                  Back To Login
                </p>
              </form>
            </>
          )}

          {/* RESET PASSWORD */}
          {view === "reset" && (
            <>
              <div className={styles.topHeading}>
                <h2>Reset Password</h2>

                <p>
                  Enter token and new
                  password
                </p>
              </div>

              <form
                onSubmit={
                  handleResetPassword
                }
                className={styles.form}
              >
                <div
                  className={styles.inputGroup}
                >
                  <FaKey />

                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter OTP"
                    value={resetData.otp}
                    onChange={handleResetChange}
                  />
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaLock />

                  <input
                    type={
                      showResetPassword
                        ? "text"
                        : "password"
                    }
                    name="newPassword"
                    placeholder="New Password"
                    value={
                      resetData.newPassword
                    }
                    onChange={
                      handleResetChange
                    }
                  />

                  <span
                    className={
                      styles.eyeIcon
                    }
                    onClick={() =>
                      setShowResetPassword(
                        !showResetPassword
                      )
                    }
                  >
                    {showResetPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </span>
                </div>

                <div
                  className={styles.inputGroup}
                >
                  <FaLock />

                  <input
                    type={
                      showResetConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={
                      resetData.confirmPassword
                    }
                    onChange={
                      handleResetChange
                    }
                  />

                  <span
                    className={
                      styles.eyeIcon
                    }
                    onClick={() =>
                      setShowResetConfirmPassword(
                        !showResetConfirmPassword
                      )
                    }
                  >
                    {showResetConfirmPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </span>
                </div>

                <button
                  type="submit"
                  className={
                    styles.submitBtn
                  }
                  disabled={loading}
                >
                  {loading
                    ? "Updating..."
                    : "Reset Password"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}