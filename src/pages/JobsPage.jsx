import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";


import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./JobsPage.css";

const API = "http://localhost:5016/api/jobs";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedQualification, setSelectedQualification] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await axios.get(API);

      const publishedJobs = (res.data.jobs || [])
        .filter(
          (job) =>
            job.jobStatus &&
            job.jobStatus.toLowerCase() === "published"
        )
        .sort(
          (a, b) =>
            new Date(b.publishDate || b.createdAt) -
            new Date(a.publishDate || a.createdAt)
        );

      setJobs(publishedJobs);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(
    () => [...new Set(jobs.map((j) => j.jobCategory).filter(Boolean))],
    [jobs]
  );

  const qualifications = useMemo(
    () => [
      ...new Set(
        jobs.flatMap((j) => j.qualification || []).filter(Boolean)
      ),
    ],
    [jobs]
  );

  const locations = useMemo(
    () => [
      ...new Set(
        jobs.flatMap((j) => j.locations || []).filter(Boolean)
      ),
    ],
    [jobs]
  );
const handleViewDetails = (jobId) => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.warning("Please login first to view job details");

    setTimeout(() => {
      navigate("/login");
    }, 1500);

    return;
  }

  navigate(`/jobs/${jobId}`);
};
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchMatch =
        !search ||
        job.postName?.toLowerCase().includes(search.toLowerCase()) ||
        job.jobCategory?.toLowerCase().includes(search.toLowerCase()) ||
        job.organization?.organizationName
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        !selectedCategory ||
        job.jobCategory === selectedCategory;

      const qualificationMatch =
        !selectedQualification ||
        job.qualification?.includes(selectedQualification);

      const locationMatch =
        !selectedLocation ||
        job.locations?.includes(selectedLocation);

      return (
        searchMatch &&
        categoryMatch &&
        qualificationMatch &&
        locationMatch
      );
    });
  }, [
    jobs,
    search,
    selectedCategory,
    selectedQualification,
    selectedLocation,
  ]);

return (
    <>
    <Navbar />
  <div className="jobs-page-wrapper">

    <div className="jobs-header">
      <h1>Latest Government Jobs 2026</h1>
      <p>
        Railway, SSC, Bank, Defence, State &
        Central Government Jobs
      </p>
    </div>

    <div className="jobs-main-layout">

      <aside className="jobs-sidebar-panel">

        <div className="jobs-search-card">
          <input
            type="text"
            placeholder="Search Jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="jobs-filter-card">

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
          >
            <option value="">All Categories</option>

            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedQualification}
            onChange={(e) =>
              setSelectedQualification(e.target.value)
            }
          >
            <option value="">
              All Qualifications
            </option>

            {qualifications.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) =>
              setSelectedLocation(e.target.value)
            }
          >
            <option value="">All India</option>

            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

        </div>

      </aside>

      <main className="jobs-content-area">

        <div className="jobs-count-box">
          {filteredJobs.length} Jobs Found
        </div>

        {loading ? (
          <div
            style={{
              background: "#fff",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            Loading Jobs...
          </div>
        ) : filteredJobs.length === 0 ? (
          <div
            style={{
              background: "#fff",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            No Published Jobs Found
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              className="jobs-item-card"
              key={job._id}
            >
              <div className="jobs-item-left">

                <div className="jobs-top-tags">

                  <span className="jobs-category-tag">
                    {job.jobCategory || "Government"}
                  </span>

                  <span className="jobs-vacancy-tag">
                    {job.totalVacancy || 0} Posts
                  </span>

                </div>

                <h2>{job.postName}</h2>

                <div className="jobs-company-name">
                  {job.organization
                    ?.organizationName ||
                    "Government Organization"}
                </div>

                <div className="jobs-meta-info">

                  <span>
                    🎓{" "}
                    {job.qualification?.length
                      ? job.qualification.join(", ")
                      : "Not Specified"}
                  </span>

                  <span>
                    📍{" "}
                    {job.locations?.length
                      ? job.locations.join(", ")
                      : "All India"}
                  </span>

                </div>

                <p>
                  {job.ShortDescription ||
                    "Read complete notification, eligibility criteria, age limit and application process."}
                </p>

              </div>

              <div className="jobs-item-right">

                <div className="jobs-date-box">
                  <span>Last Date</span>

                  <strong>
                    {job.endDate
                      ? new Date(
                          job.endDate
                        ).toLocaleDateString()
                      : "N/A"}
                  </strong>
                </div>

             <button
  type="button"
  className="jobs-apply-btn"
  onClick={() => handleViewDetails(job._id)}
>
  View Details
</button>

              </div>
            </div>
          ))
        )}

      </main>

    </div>

  </div>
  <Footer />
  </>
);
};

export default JobsPage;