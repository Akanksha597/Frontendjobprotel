"use client";
import React from "react";
import { Card, Row, Col, Button } from "antd";
import Layout from "../Layout/Layout";
import {
  FaSearch,
  FaBriefcase,
  FaClipboardList,
  FaUserCircle,
} from "react-icons/fa";

const Dashboard = () => {
  return (
    <Layout>
      <div
        style={{
          minHeight: "100vh",
          padding: "40px",
          fontFamily: "Inter, sans-serif",
          background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
        }}
      >
        {/* HERO SECTION */}
        <div
          style={{
            padding: "30px",
            borderRadius: "20px",
            background: "linear-gradient(135deg,#4f46e5,#3b82f6)",
            color: "#fff",
            marginBottom: "30px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          }}
        >
          <h1 style={{ fontSize: "34px", margin: 0 }}>
            👋 Welcome to Your Job Portal
          </h1>
          <p style={{ marginTop: "10px", opacity: 0.9 }}>
            Discover jobs, track applications, and build your career easily
          </p>

          <Button
            style={{
              marginTop: "15px",
              background: "#fff",
              color: "#3b82f6",
              fontWeight: "600",
              borderRadius: "10px",
            }}
          >
            Explore Jobs
          </Button>
        </div>

        {/* FEATURE CARDS */}
        <Row gutter={[20, 20]}>
          {/* Card 1 */}
          <Col xs={24} md={8}>
            <Card
              hoverable
              style={{
                borderRadius: "18px",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                transition: "0.3s",
              }}
            >
              <FaSearch size={30} color="#4f46e5" />
              <h2>Search Jobs</h2>
              <p style={{ color: "#64748b" }}>
                Find latest job openings matching your skills
              </p>
              <Button type="primary" style={{ borderRadius: "8px" }}>
                Search
              </Button>
            </Card>
          </Col>

          {/* Card 2 */}
          <Col xs={24} md={8}>
            <Card
              hoverable
              style={{
                borderRadius: "18px",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <FaClipboardList size={30} color="#f97316" />
              <h2>Applications</h2>
              <p style={{ color: "#64748b" }}>
                Track all your job applications in one place
              </p>
              <Button type="primary" danger style={{ borderRadius: "8px" }}>
                View
              </Button>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col xs={24} md={8}>
            <Card
              hoverable
              style={{
                borderRadius: "18px",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <FaUserCircle size={30} color="#10b981" />
              <h2>Profile</h2>
              <p style={{ color: "#64748b" }}>
                Update resume, skills and personal info
              </p>
              <Button type="primary" style={{ borderRadius: "8px" }}>
                Open
              </Button>
            </Card>
          </Col>
        </Row>

        {/* BOTTOM SECTION */}
        <div
          style={{
            marginTop: "30px",
            padding: "25px",
            borderRadius: "18px",
            background: "#fff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          }}
        >
          <h2>🔥 Recommended Jobs</h2>
          <p style={{ color: "#64748b" }}>
            No jobs yet — start searching to see recommendations.
          </p>
          <Button type="primary">Browse Jobs</Button>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;