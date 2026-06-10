import React, { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaSearch,
  FaHome,
  FaClock,
  FaBriefcase,
  FaFileAlt,
} from "react-icons/fa";
import "./jobcomp.css";
import { Link } from "react-router-dom";

const JobSearchBanner = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
const resultsRef = useRef(null);
const [showResults, setShowResults] = useState(false);
const [advancedSearch, setAdvancedSearch] = useState({
  title: "",
  category: "",
  qualification: "",
  locations: "",
});
const locations = [
  ...new Set(
    jobs.flatMap((job) => job.locations || [])
  ),
];

const qualifications = [
  ...new Set(
    jobs.flatMap((job) => job.qualification || [])
  ),
];
  const organizations = [
  ...new Map(
    jobs.map((job) => [
      job.organization?._id,
      job.organization,
    ])
  ).values(),
];

const handleAdvancedSearch = () => {
  const results = jobs.filter((job) => {
    return (
      (!advancedSearch.title ||
        job.postName
          ?.toLowerCase()
          .includes(
            advancedSearch.title.toLowerCase()
          )) &&

      (!advancedSearch.category ||
        job.jobCategory ===
          advancedSearch.category) &&

      (!advancedSearch.location ||
        job.locations?.includes(
          advancedSearch.location
        )) &&

      (!advancedSearch.qualification ||
        job.qualification?.includes(
          advancedSearch.qualification
        ))
    );
  });

  setFilteredJobs(results);
  setShowResults(true);

  setTimeout(() => {
    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, 200);
};

const clearAdvancedSearch = () => {
  setAdvancedSearch({
    ...advancedSearch,
    category: "",
    qualification: "",
    location: "",
  });

  setShowResults(false);
};

 useEffect(() => {
  fetch("http://localhost:5016/api/jobs")
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {

        const publishedJobs = data.jobs.filter(
          (job) => job.jobStatus === "Published"
        );

        setJobs(publishedJobs);
        setFilteredJobs(publishedJobs);
      }
    })
    .catch((err) => console.log(err));
}, []);

  const categories = [...new Set(jobs.map((job) => job.jobCategory))];

const handleSearch = (value) => {
  setKeyword(value);

  if (!value.trim()) {
    setFilteredJobs(jobs);
    return;
  }

  const searchText = value.toLowerCase();

  const results = jobs.filter((job) => {
    return (
      job.postName?.toLowerCase().includes(searchText) ||
      job.jobCategory?.toLowerCase().includes(searchText) ||
      job.organization?.organizationName
        ?.toLowerCase()
        .includes(searchText) ||
      job.qualification
        ?.join(" ")
        .toLowerCase()
        .includes(searchText) ||
      job.locations
        ?.join(" ")
        .toLowerCase()
        .includes(searchText)
    );
  });

  setFilteredJobs(results);

  setTimeout(() => {
    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, 100);
};

  return (
    
       <>
          <ToastContainer />
    <section className="job-banner-wrapper">
      <div className="job-banner-container">
        {/* LEFT CARD */}
        <div className="job-card">
          <h3 className="card-title">Jobs By Organization</h3>

{organizations.slice(0, 6).map((org) => (
  <div className="menu-item" key={org._id}>
    <img
      src={org.organizationLogo}
      alt={org.organizationName}
      className="org-logo"
    />

    <span>{org.organizationName}</span>
  </div>
))}
         <Link to="/jobs" target="_blank" rel="noopener noreferrer">
                                    <button className="viewBtn">
                                        View More →
                                    </button>
                                    </Link>
        </div>
        

        {/* CENTER SEARCH */}
        <div className="search-card">
          <h2 className="search-title">Search Your Dream Job</h2>

          <p className="search-subtitle">
            Search from thousands of job opportunities
          </p>

           <div className="search-box">
  <FaSearch className="search-icon" />

  <input
    type="text"
    placeholder="Search Job Title or Category"
    value={keyword}
    onChange={(e) => handleSearch(e.target.value)}
  />

  {keyword && (
    <button
      className="clear-btn"
      onClick={() => {
        setKeyword("");
        setFilteredJobs(jobs);
      }}
    >
      ✕
    </button>
  )}
</div>

          {/* Suggestions */}
          {keyword && (
            <div className="search-suggestions">
              {filteredJobs.length > 0 ? (
                filteredJobs.slice(0, 5).map((job) => (
                  <div
                    key={job._id}
                    className="suggestion-item"
                  >
                    <img
                      src={job.organization?.organizationLogo}
                      alt={job.organization?.organizationName}
                      className="job-logo"
                    />

                    <div>
                      <h5>{job.postName}</h5>

                      <p>
                        {job.organization?.organizationName} •{" "}
                        {job.jobCategory}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-result">
                  No jobs found
                </div>
              )}
            </div>
          )}

          {/* <button className="search-btn">
            <FaSearch />
            Search Jobs
          </button> */}

  <button
  className="advanced-btn"
  onClick={() => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.warning("Please Login First");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);

      return;
    }

    setShowAdvanced(!showAdvanced);
  }}
>
  Advanced Search
</button>
{
  showAdvanced && (
    <div className="advanced-search-card">

  <input
    type="text"
    placeholder="Job Title"
    value={advancedSearch.title}
    onChange={(e) =>
      setAdvancedSearch({
        ...advancedSearch,
        title: e.target.value,
      })
    }
  />

  <select
    value={advancedSearch.category}
    onChange={(e) =>
      setAdvancedSearch({
        ...advancedSearch,
        category: e.target.value,
      })
    }
  >
    <option value="">
      Select Category
    </option>

    {categories.map((cat) => (
      <option key={cat} value={cat}>
        {cat}
      </option>
    ))}
  </select>

  <select
    value={advancedSearch.location}
    onChange={(e) =>
      setAdvancedSearch({
        ...advancedSearch,
        location: e.target.value,
      })
    }
  >
    <option value="">
      Select Location
    </option>

    {locations.map((loc) => (
      <option key={loc} value={loc}>
        {loc}
      </option>
    ))}
  </select>

  <select
    value={advancedSearch.qualification}
    onChange={(e) =>
      setAdvancedSearch({
        ...advancedSearch,
        qualification: e.target.value,
      })
    }
  >
    <option value="">
      Select Qualification
    </option>

    {qualifications.map((q) => (
      <option key={q} value={q}>
        {q}
      </option>
    ))}
  </select>

  <div className="advanced-buttons">

    <button
      onClick={handleAdvancedSearch}
    >
      Search
    </button>

    <button
      className="reset-btn"
      onClick={clearAdvancedSearch}
    >
      Clear
    </button>

   <button
  className="cancel-btn"
  onClick={() => {
    setShowAdvanced(false);
    setShowResults(false);
  }}
>
  Cancel
</button>

  </div>
</div>
    
  )
}
{showResults && (
  <div
    ref={resultsRef}
    className="job-results-section"
  >
    {filteredJobs.length > 0 ? (
      filteredJobs.map((job) => (
        <div
          key={job._id}
          className="job-result-card"
        >
        
          <h3>{job.postName}</h3>
            <div className="result-header">
          <p>
            <strong>Category:</strong>{" "}
            {job.jobCategory}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {job.locations?.join(", ")}
          </p>
     
          <p>
            <strong>Qualification:</strong>{" "}
            {job.qualification?.join(", ")}
          </p>
            </div>

            <Link to="/jobs" target="_blank" rel="noopener noreferrer">
                                       <button className="viewBtn">
                                           View More →
                                       </button>
                                       </Link>
        </div>
      ))
    ) : (
      <div className="no-result">
        No jobs found
      </div>
    )}
  </div>
)}
        </div>

        {/* RIGHT CARD */}
        <div className="job-card">
          <h3 className="card-title">Jobs By Category</h3>

          {categories.map((category, index) => (
            <div className="menu-item" key={index}>
              <FaBriefcase />
              <span>{category}</span>
            </div>
          ))}
                <Link to="/jobs" target="_blank" rel="noopener noreferrer">
                                           <button className="viewBtn">
                                               View More →
                                           </button>
                                           </Link>
        </div>
      </div>
    </section>
      </>
  );
};



export default JobSearchBanner;