import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import "./JobDetails.css";

const JOB_API =
  "http://localhost:5016/api/jobs";

const RECENT_VIEW_API =
  "http://localhost:5016/api/Recentview/add";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchJob();
    saveRecentView();
  }, [id]);

  // ======================================
  // SAVE RECENT VIEW
  // ======================================

  const saveRecentView =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) return;

        await axios.post(
          RECENT_VIEW_API,
          {
            jobId: id,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log(
          "Recent view saved"
        );
      } catch (error) {
        console.error(
          "Recent View Error:",
          error.response?.data ||
            error.message
        );
      }
    };

  // ======================================
  // FETCH JOB DETAILS
  // ======================================

  const fetchJob = async () => {
    try {
      setLoading(true);

      const response =
        await fetch(
          `${JOB_API}/${id}`
        );

      const data =
        await response.json();

      if (data.success) {
        setJob(data.job);
      }
    } catch (error) {
      console.error(
        "Error fetching job:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // LOADING
  // ======================================

  if (loading) {
    return (
      <div className="loading-container">
        Loading Job Details...
      </div>
    );
  }

  // ======================================
  // JOB NOT FOUND
  // ======================================

  if (!job) {
    return (
      <div className="loading-container">
        Job Not Found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="job-details-container">

        {/* HERO SECTION */}

        <div className="hero-card">
          <div className="hero-left">

            <img
              src={
                job.organization
                  ?.organizationLogo ||
                "https://via.placeholder.com/100"
              }
              alt="Organization"
              className="org-logo"
            />

            <div>
              <h1>{job.postName}</h1>

              <p>
                {
                  job.organization
                    ?.organizationName
                }
              </p>

              <span className="advertisement">
                Advt No :
                {
                  job.advertisementNumber
                }
              </span>
            </div>

          </div>

          <div className="hero-right">

            <div className="vacancy-box">
              <span>
                Total Vacancy
              </span>

              <h2>
                {
                  job.totalVacancy
                }
              </h2>
            </div>

            <div className="status-box">
              {job.jobStatus}
            </div>

          </div>
        </div>

        {/* JOB OVERVIEW */}

        <div className="job-card">
          <h2>Job Overview</h2>

          <div className="overview-grid">

            <div className="info-box">
              <span>
                Job Category
              </span>
              <strong>
                {
                  job.jobCategory
                }
              </strong>
            </div>

            <div className="info-box">
              <span>
                Advertisement No.
              </span>
              <strong>
                {
                  job.advertisementNumber
                }
              </strong>
            </div>

            <div className="info-box">
              <span>
                Organization
              </span>
              <strong>
                {
                  job.organization
                    ?.organizationName
                }
              </strong>
            </div>

            <div className="info-box">
              <span>
                Publish Date
              </span>
              <strong>
                {new Date(
                  job.publishDate
                ).toLocaleDateString()}
              </strong>
            </div>

          </div>
        </div>

        {/* IMPORTANT DATES */}

        <div className="job-card">
          <h2>Important Dates</h2>

          <div className="overview-grid">

            <div className="info-box">
              <span>
                Release Date
              </span>

              <strong>
                {job.releaseDate
                  ? new Date(
                      job.releaseDate
                    ).toLocaleDateString()
                  : "-"}
              </strong>
            </div>

            <div className="info-box">
              <span>
                Application Start
              </span>

              <strong>
                {job.startDate
                  ? new Date(
                      job.startDate
                    ).toLocaleDateString()
                  : "-"}
              </strong>
            </div>

            <div className="info-box">
              <span>
                Last Date
              </span>

              <strong>
                {job.endDate
                  ? new Date(
                      job.endDate
                    ).toLocaleDateString()
                  : "-"}
              </strong>
            </div>

            <div className="info-box">
              <span>
                Valid Till
              </span>

              <strong>
                {job.jobPostValidEndDate
                  ? new Date(
                      job.jobPostValidEndDate
                    ).toLocaleDateString()
                  : "-"}
              </strong>
            </div>

          </div>
        </div>

        {/* AGE LIMIT */}

        <div className="job-card">
          <h2>Age Limit</h2>

          <div className="overview-grid">

            <div className="info-box">
              <span>
                Minimum Age
              </span>

              <strong>
                {
                  job.age?.minimum
                }{" "}
                Years
              </strong>
            </div>

            <div className="info-box">
              <span>
                Maximum Age
              </span>

              <strong>
                {
                  job.age?.maximum
                }{" "}
                Years
              </strong>
            </div>

          </div>
        </div>

        {/* QUALIFICATION */}

        <div className="job-card">
          <h2>
            Educational
            Qualification
          </h2>

          <ul className="qualification-list">
            {job.qualification?.map(
              (
                item,
                index
              ) =>
                item && (
                  <li
                    key={index}
                  >
                    {item}
                  </li>
                )
            )}
          </ul>
        </div>

        {/* CATEGORY VACANCY */}

        <div className="job-card">
          <h2>
            Category Wise Vacancy
            Distribution
          </h2>

          <div className="vacancy-grid">
            {Object.entries(
              job.categoryVacancy ||
                {}
            ).map(
              ([
                category,
                count,
              ]) => (
                <div
                  className="vacancy-card"
                  key={
                    category
                  }
                >
                  <div className="vacancy-icon">
                    {category
                      .substring(
                        0,
                        2
                      )
                      .toUpperCase()}
                  </div>

                  <div className="vacancy-content">
                    <h4>
                      {
                        category
                      }
                    </h4>

                    <h3>
                      {count}
                    </h3>

                    <span>
                      Posts
                      Available
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* APPLICATION FEES */}

        <div className="job-card">
          <h2>
            Application Fee
            Details
          </h2>

          <div className="fees-grid">
            {Object.entries(
              job.applicationFees ||
                {}
            ).map(
              ([
                category,
                fee,
              ]) => (
                <div
                  className="fee-card"
                  key={
                    category
                  }
                >
                  <div className="fee-header">
                    <span>
                      {
                        category
                      }
                    </span>
                  </div>

                  <div className="fee-price">
                    {fee ===
                      null ||
                    fee === 0
                      ? "FREE"
                      : `₹ ${fee}`}
                  </div>

                  <div className="fee-status">
                    {fee ===
                      null ||
                    fee === 0
                      ? "No Fee Required"
                      : "Application Fee"}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* DESCRIPTION */}

        <div className="job-card">
          <h2>
            Job Description
          </h2>

          <div
            className="job-description"
            dangerouslySetInnerHTML={{
              __html:
                job.jobDescription,
            }}
          />
        </div>

        {/* TAGS */}

        {job.hashtags
          ?.length > 0 && (
          <div className="job-card">
            <h2>Tags</h2>

            <div className="tags-container">
              {job.hashtags.map(
                (
                  tag,
                  index
                ) => (
                  <span
                    key={
                      index
                    }
                    className="tag"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {/* IMPORTANT LINKS */}

        <div className="job-card">
          <h2>
            Important Links
          </h2>

          <div className="button-group">

            {job.applyOnlineLink && (
              <a
                href={
                  job.applyOnlineLink
                }
                target="_blank"
                rel="noreferrer"
                className="apply-btn"
              >
                Apply Online
              </a>
            )}

            {job.notificationLink && (
              <a
                href={
                  job.notificationLink
                }
                target="_blank"
                rel="noreferrer"
                className="notification-btn"
              >
                Download
                Notification
              </a>
            )}

            {job.organizationWebsite && (
              <a
                href={
                  job.organizationWebsite
                }
                target="_blank"
                rel="noreferrer"
                className="website-btn"
              >
                Official
                Website
              </a>
            )}

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
};

export default JobDetails;