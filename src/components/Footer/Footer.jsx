import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="govFooter">

      <div className="footerTop">
        <div className="container">
          <div className="row g-4">

            {/* About */}
            <div className="col-lg-4 col-md-6">
              <div className="footerWidget">
                <h3>Job Portal</h3>

                <p>
                  India's trusted government job portal providing
                  latest Sarkari Naukri Government Recruitment updates.
                </p>

               
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <div className="footerWidget">
                <h4>Quick Links</h4>

                <ul>
                  <li>
                    <a href="/">Home</a>
                  </li>

                  <li>
                    <a href="/">Latest Jobs</a>
                  </li>

                  

                  <li>
                    <a href="/">Contact Us</a>
                  </li>

                  <li>
                    <a href="/">Register / Login </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Categories */}
            <div className="col-lg-3 col-md-6">
              <div className="footerWidget">
                <h4>Top Categories</h4>

                <ul>
                  <li>
                    <a href="/">Railway Jobs</a>
                  </li>

                  <li>
                    <a href="/">Bank Jobs</a>
                  </li>

                  <li>
                    <a href="/">SSC Jobs</a>
                  </li>

                  <li>
                    <a href="/">Police Jobs</a>
                  </li>

                  <li>
                    <a href="/">Defence Jobs</a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact */}
            <div className="col-lg-3 col-md-6">
              <div className="footerWidget">
                <h4>Contact Us</h4>

                <div className="contactItem">
                  <FaMapMarkerAlt />
                  <span>Pune, Maharashtra, India</span>
                </div>

                <div className="contactItem">
                  <FaPhoneAlt />
                  <span>+91 9876543210</span>
                </div>

                <div className="contactItem">
                  <FaEnvelope />
                  <span>support@jobportal.com</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footerBottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Job Portal. All Rights Reserved.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;