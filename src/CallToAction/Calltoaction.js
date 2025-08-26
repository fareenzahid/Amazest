import React from 'react';
import './Calltoaction .css';
import { useNavigate } from 'react-router-dom';

const CallToAction = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/", { state: { scrollTo: "contact" } });
  };

  return (
    <div className="cta-section">
      <div className="cta-container">
        <div className="cta-text">
          Let's Discuss How Our <span className="cta-highlight">Amazest</span>
          <br />
          <span className="cta-highlight-bold">Growth Engine</span> Can Scale Your Business!
        </div>
        
        {/* ✅ New container to hold both buttons */}
        <div className="cta-button-container">
          <button className="cta-button" onClick={handleClick}>
            Speak with Our Team
          </button>
          {/* ✅ The new "Get a Free Audit" button */}
          <button className="cta-button cta-audit-button" onClick={handleClick}>
            Get a Free Audit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;