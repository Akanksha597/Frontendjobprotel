import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaMapMarkerAlt,
  FaBuilding,
  FaClock,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./RecentViewedJobs.css";
import Layout from "../../Layout/Layout";

const API =
  "http://localhost:5016/api/Recentview/recent-jobs";

const RecentViewedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchRecentJobs();
  }, []);

  const fetchRecentJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(res.data.jobs || []);
    } catch (error) {
      toast.error("Failed to load recently viewed jobs");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="rvj-loader">
          <div className="rvj-loader-box">
            <div className="rvj-spinner"></div>
            <h3>Loading Jobs...</h3>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="rvj-wrapper">
        <div className="rvj-container">

          {/* Header */}
          <div className="rvj-banner">
            <span className="rvj-badge">
              Recently Visited
            </span>

            <h1 className="rvj-title">
              Recently Viewed Jobs
            </h1>

            <p className="rvj-subtitle">
              Continue exploring jobs you've
              recently viewed and apply before
              the deadline.
            </p>
          </div>

          {/* Empty State */}
          {jobs.length === 0 ? (
            <div className="rvj-empty">
              <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                alt="No Jobs"
              />

              <h2>No Recently Viewed Jobs</h2>

              <p>
                Browse available opportunities
                and your viewed jobs will appear
                here automatically.
              </p>

              <button
                className="rvj-btn-empty"
                onClick={() =>
                  navigate("/jobs")
                }
              >
                Browse Jobs
              </button>
            </div>
          ) : (
            <div className="rvj-grid">
              {jobs.map((item) => {
                const job = item.job;

                return (
                  <div
                    key={item._id}
                    className="rvj-card"
                  >
                    {/* Top */}
                    <div className="rvj-card-header">
                      <div>
                        <h3 className="rvj-job-title">
                          {job?.postName}
                        </h3>

                        <span className="rvj-company">
                          {job?.organization
                            ?.organizationName ||
                            "Organization"}
                        </span>
                      </div>

                      <span className="rvj-status">
                        {job?.jobStatus ||
                          "Active"}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="rvj-info-box">

                      <div className="rvj-info-item">
                        <FaBuilding />
                        <span>
                          {job?.organization
                            ?.organizationName ||
                            "Organization"}
                        </span>
                      </div>

                      <div className="rvj-info-item">
                        <FaMapMarkerAlt />
                        <span>
                          {job?.locations?.length
                            ? job.locations.join(
                                ", "
                              )
                            : "Location Not Available"}
                        </span>
                      </div>

                      <div className="rvj-info-item">
                        <FaClock />
                        <span>
                          Last Date :{" "}
                          {job?.endDate
                            ? new Date(
                                job.endDate
                              ).toLocaleDateString(
                                "en-IN"
                              )
                            : "N/A"}
                        </span>
                      </div>

                    </div>

                    {/* Qualification */}
                    {job?.qualification
                      ?.length > 0 && (
                      <div className="rvj-skill-area">
                        {job.qualification.map(
                          (q, index) => (
                            <span
                              key={index}
                              className="rvj-skill-tag"
                            >
                              {q}
                            </span>
                          )
                        )}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="rvj-footer">
                      <button
                        className="rvj-btn"
                        onClick={() =>
                          navigate(
                            `/jobs/${job._id}`
                          )
                        }
                      >
                        View Job Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default RecentViewedJobs;