import React, { useState } from "react";
import axios from "axios";
import "./ContactUs.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
const API_URL = "http://localhost:5016/api/contacts/contact";

export default function ContactUs() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};

    if (!formData.name.trim())
      temp.name = "Name is required";

    if (formData.name.length < 3)
      temp.name =
        "Name must be at least 3 characters";

    if (!formData.email.trim()) {
      temp.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      temp.email = "Invalid email";
    }

    if (!formData.phone.trim()) {
      temp.phone = "Phone required";
    } else if (
      !/^[0-9]{10}$/.test(
        formData.phone
      )
    ) {
      temp.phone =
        "Enter valid 10 digit number";
    }

    if (!formData.subject.trim())
      temp.subject =
        "Subject is required";

    if (!formData.message.trim()) {
      temp.message =
        "Message is required";
    } else if (
      formData.message.length < 20
    ) {
      temp.message =
        "Message must be at least 20 characters";
    }

    setErrors(temp);

    return (
      Object.keys(temp).length === 0
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const { data } =
        await axios.post(
          API_URL,
          formData
        );

      toast.success(data.message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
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
    <>
    <Navbar />
     <section className="cu-page">
  <div className="cu-wrapper">

    <div className="cu-form-side">

      <div className="cu-heading">
        <span className="cu-badge">Contact Support</span>
        <h1>Let's Start a Conversation</h1>

        <p>
          Have questions, feedback, or need assistance?
          Fill out the form and our team will get back to you as soon as possible.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="cu-form">

        <div className="cu-field">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          <small>{errors.name}</small>
        </div>

        <div className="cu-field">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <small>{errors.email}</small>
        </div>

        <div className="cu-field">
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <small>{errors.phone}</small>
        </div>

        <div className="cu-field">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <small>{errors.subject}</small>
        </div>

        <div className="cu-field">
          <textarea
            rows="5"
            name="message"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
          />
          <small>{errors.message}</small>
        </div>

        <button
          type="submit"
          className="cu-submit-btn"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

      </form>
    </div>

    <div className="cu-image-side">

      <img
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200"
        alt="Contact"
      />

      <div className="cu-floating-card">
        <h3>Need Help?</h3>

        <p>
          Our dedicated support team is available
          Monday to Saturday.
        </p>

        <div className="cu-contact-mail">
          support@yourcompany.com
        </div>
      </div>

      <div className="cu-glass-card">
        <span>24/7 Support</span>
        <strong>Fast Response Team</strong>
      </div>

    </div>

  </div>
</section>

      <ToastContainer />
      <Footer />
    </>
  );
}