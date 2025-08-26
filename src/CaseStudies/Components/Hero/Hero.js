import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-container">
      {/* Decorative Background Elements */}
      <div className="background-decorations">
        
        {/* NEW: Left side doodle element */}
        <div className="left-doodle-container">
          <svg viewBox="0 0 150 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* The loopy line */}
            <path 
              d="M113.5 2.5C12.5 40.5 -48 135.5 61 168.5C148 195 113.5 214.5 91.5 204.5C69.5 194.5 91.5 180 123 191.5" 
              stroke="#4A4A4A" 
              strokeWidth="3"
            />
            {/* The star at the end */}
            <path 
              d="M123 191.5L132.258 185.545L141.516 191.5L138.647 181.523L147.775 175.795L137.359 175.545L132.258 166L127.157 175.545L116.741 175.795L125.869 181.523L123 191.5Z" 
              fill="#FF9900"
            />
          </svg>
        </div>
        
        {/* NEW: Two small stars on the right */}
        <div className="decorative-star-1">
          <svg viewBox="0 0 100 100" fill="#FFC700" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0L61.226 38.774L100 50L61.226 61.226L50 100L38.774 61.226L0 50L38.774 38.774L50 0Z"/>
          </svg>
        </div>
        <div className="decorative-star-2">
          <svg viewBox="0 0 100 100" fill="#FFC700" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0L61.226 38.774L100 50L61.226 61.226L50 100L38.774 61.226L0 50L38.774 38.774L50 0Z"/>
          </svg>
        </div>

      </div>
      
      {/* Main Content (No changes here) */}
      <div className="main-content">
        <div className="content-center">
          <h1 className="main-heading">Case Studies</h1>
          <div className="description-container">
            <p className="primary-description">
              Witness how we help businesses transform from struggling to successful on Amazon.
            </p>
            <p className="secondary-description">
              Become an Amazon success story with our tailored solutions and proven track record.
            </p>
          </div>
             <div className="">
  <button
    className="cta-button"
    onClick={() => {
      const section = document.getElementById("case-studies");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }}
  >
    View Our Success Stories
  </button>

        </div>
        
        </div>
      </div>
    </div>
  );
};

export default Hero;