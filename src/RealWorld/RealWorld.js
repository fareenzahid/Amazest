import React from "react";
import { Link } from "react-router-dom"; // Make sure you have react-router-dom installed
import "./RealWorld.css"; // We will create this new CSS file next
import caseStudiesData from "../CaseStudies/Components/AllCaseStudies/Data"; // Adjust path if necessary

// A helper function to create URL-friendly slugs from titles
const slugify = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Replace spaces and special chars with a hyphen
    .replace(/(^-|-$)/g, '');      // Remove leading or trailing hyphens
};

const RealWorld = () => {
  // We'll only show the first 4 case studies on this page
  const displayedStudies = caseStudiesData.slice(0, 4);

  return (
    <div className="realworld-section">
      <div className="realworld-header">
        <div className="eyebrow-text">REAL WORLD RESULTS</div>
        <h1>
          50+ Brands Trust Us — <br />
          <span className="deliver-line">
            Because <span className="highlight">We Deliver.</span>
          </span>
        </h1>
      </div>

      <div className="case-study-grid">
        {displayedStudies.map((study) => (
          <div key={study.title} className="case-study-card">
            {/* <div className="card-image-container">
              <img src={study.imageSrc} alt={`${study.title} case study`} />
            </div> */}
            <div className="card-content">
              <div className="card-stats">
                {study.stats.map((stat) => (
                  <div key={stat.label} className="stat-item">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
              <h3 className="card-title">{study.title}</h3>
              <p className="card-description">{study.description}</p>
            </div>
            <div className="card-footer">
              <Link
                to={`/case-study/${slugify(study.title)}`}
                className="card-readmore-link"
                aria-label={`Read more about ${study.title}`}
              >
                <span>Read Case Study</span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="arrow-icon"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7V17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RealWorld;