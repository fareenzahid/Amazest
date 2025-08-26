import React from 'react';
import './AllcaseStudies.css'; // Your CSS file
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer'; // 👈 1. Import the hook

const CaseStudySection = ({
  title,
  description,
  stats,
  imageSrc,
  imageOnLeft = false,
  details = [],
}) => {
  // 👇 2. Use the hook to track the component's visibility
  const { ref, inView } = useInView({
    triggerOnce: true, // Animate only once
    threshold: 0.1,    // Trigger when 10% of the component is visible
  });

  const containerClasses = `cs-container ${imageOnLeft ? 'image-on-left' : ''}`;
  
  // 👇 3. Add a dynamic class to the section for the animation
  const sectionClasses = `cs-section ${inView ? 'is-visible' : ''}`;

  return (
    // 👇 4. Attach the ref and the dynamic classes
    <section className={sectionClasses} ref={ref}>
      <div className={containerClasses}>

        {/* Image Column */}
        <div className="cs-image-card">
          <img src={imageSrc} alt={title} className="cs-image" />
        </div>

        {/* Text Content Column */}
        <div className="cs-text-content">
          <h3 className="cs-title">{title}
            <Link
              to={`/case-study/${title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')}`}
              aria-label={`Read more about ${title}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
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
          </h3>
          <p className="cs-description">{description}</p>

          {/* Optional Details Section */}
          {details.length > 0 && (
            <ul className="cs-details">
              {details.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}

          <div className="cs-stats">
            {stats.map((stat, index) => (
              <div key={index} className="cs-stat-item">
                <span className="cs-stat-value">{stat.value}</span>
                <span className="cs-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CaseStudySection;