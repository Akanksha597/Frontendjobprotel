import React, { useEffect, useState } from "react";
import axios from "axios";
import "./JobHeroSection.css";
import { Lia500Px } from "react-icons/lia";
import { Link } from "react-router-dom";
const JobHeroSection = () => {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

  const fetchJobs = async () => {
    try {
        const { data } = await axios.get(
            "http://localhost:5016/api/jobs"
        );

        if (data.success) {
            const publishedJobs = data.jobs.filter(
                (job) => job.jobStatus === "Published"
            );

            setJobs(publishedJobs);
        }
    } catch (error) {
        console.log(error);
    }
};

    // Qualification + Age Data
    const qualificationMap = {};

    jobs.forEach((job) => {
        const qualification =
            job.qualification?.[0]?.trim() || "Not Specified";

        if (!qualificationMap[qualification]) {
            qualificationMap[qualification] = {
                count: 0,
                minAge: job.age?.minimum || 0,
                maxAge: job.age?.maximum || 0,
            };
        }

        qualificationMap[qualification].count += 1;
    });

    const qualificationList = Object.entries(qualificationMap);

    return (
        <section className="jobHero">
            <div className="container">
                <div className="row g-4 align-items-stretch">

                    {/* Left Card */}
                    <div className="col-lg-3 col-md-6">
                        <div className="sideCard">

                            <div className="cardHeader">
                                <span className="icon">🎓</span>
                                <h5>Jobs by Qualification</h5>
                            </div>

                            {qualificationList.length > 0 ? (
                                qualificationList.slice(0, 6).map(([qualification, data]) => (
                                    <div key={qualification} className="skillItem">
                                        <div>
                                            <strong>{qualification}</strong>

                                        </div>

                                        <span className="count">
                                            <p>
                                                Age: {data.minAge}-{data.maxAge} Years
                                            </p>
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <p>No Data Found</p>
                            )}
                            <Link to="/jobs" target="_blank" rel="noopener noreferrer">
                            <button className="viewBtn">
                                View More →
                            </button>
                            </Link>
                        </div>
                    </div>

                    {/* Center Banner */}
                    <div className="col-lg-6">
                        <div className="bannerCard">

                            <div className="bannerContent">
                                <h2>
                                    India's Trusted Portal
                                    <br />
                                    For Government Jobs
                                </h2>

                                <p>
                                    Explore thousands of jobs and apply to top
                                    organizations hiring now.
                                </p>

                                <button className="exploreBtn">
                                    Explore Jobs →
                                </button>
                            </div>


                        </div>
                    </div>

                    {/* Right Card */}
                    <div className="col-lg-3 col-md-6">
                        <div className="sideCard">

                            <div className="cardHeader">
                                <span className="icon">💼</span>
                                <h5>Latest Jobs</h5>
                            </div>

                            {jobs.slice(0, 5).map((job) => (
                                <div key={job._id} className="jobItem">

                                    <div className="jobLogo">
                                        <img
                                            src={job.organization?.organizationLogo}
                                            alt=""
                                        />
                                    </div>

                                    <div className="jobInfo">
                                        <h6>{job.postName}</h6>

                                        <span>
                                            {job.organization?.organizationName}
                                        </span>

                                        <small>
                                            Vacancy: {job.totalVacancy}
                                        </small>
                                    </div>
                                </div>
                            ))}
                            <Link to="/jobs" target="_blank" rel="noopener noreferrer">
                            <button className="viewBtn">
                                View More →
                            </button>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default JobHeroSection;