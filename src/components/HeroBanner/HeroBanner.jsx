import React from "react";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaRocket,
  FaFileAlt,
} from "react-icons/fa";
import heroBg from "../../assets/Heroimage/heroimages.png";
const Banner = () => {
  return (
    <section style={styles.banner}>
      {/* Background Wheel */}
      <div style={styles.wheel}></div>

      <div style={styles.container}>
        {/* Left Content */}
        <div style={styles.left}>
          <h1 style={styles.heading}>
            Build Your Career
            <br />
            <span style={styles.highlight}>Serve The Nation</span>
          </h1>

          <p style={styles.subtitle}>
            Find 1000+ Government Jobs Across India
          </p>

          <div style={styles.features}>
            <div style={styles.feature}>
              <FaShieldAlt color="#2563eb" />
              <span>Verified Notifications</span>
            </div>

            <div style={styles.feature}>
              <FaCheckCircle color="#16a34a" />
              <span>Secure & Trusted</span>
            </div>

            <div style={styles.feature}>
              <FaRocket color="#9333ea" />
              <span>Easy Application</span>
            </div>

            <div style={styles.feature}>
              <FaFileAlt color="#f97316" />
              <span>100% Free</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        
      </div>
    </section>
  );
};

const styles = {
banner: {
    width: "100%",
    minHeight: "500px",
    backgroundImage: `url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
  },
  wheel: {
    position: "absolute",
    width: "320px",
    height: "320px",
    borderRadius: "50%",
    border: "10px solid rgba(37,99,235,0.05)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    opacity: 0.4,
  },

  container: {
    maxWidth: "1400px",
    width: "100%",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    padding: "40px 5%",
    flexWrap: "wrap",
  },

  left: {
    flex: "1 1 500px",
    zIndex: 2,
  },

  heading: {
    fontSize: "clamp(2rem, 5vw, 4rem)",
    lineHeight: "1.15",
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: "15px",
  },

  highlight: {
    color: "#2563eb",
  },

  subtitle: {
    fontSize: "clamp(1rem, 2vw, 1.25rem)",
    color: "#ffffff",
    marginBottom: "30px",
    fontWeight: "500",
  },

  features: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
  },

  feature: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#ffffff",
    padding: "10px 16px",
    borderRadius: "30px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
  },

  right: {
    flex: "1 1 500px",
    textAlign: "right",
    zIndex: 2,
  },

  image: {
    width: "100%",
    maxWidth: "700px",
    height: "auto",
    objectFit: "contain",
  },
};

export default Banner;