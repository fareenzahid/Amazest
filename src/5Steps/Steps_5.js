import React from "react";
import "./Steps.css"; // We will update this CSS file
import { stepsData } from "../data/Data";

const Steps_5 = () => {
  return (
    <div className="steps-section">
      <div className="steps-container">
        {/* Left-side Static Content */}
        <div className="steps-left-content">
          <div className="steps-header">
            <button className="process-button">OUR PROCESS - YOUR SUCCESS</button>
            <h1>
              Efficient <span className="highlight-text">5-Step Process</span>
            </h1>
            <p>
              Increase revenue and save dozens of hours a week with our 5-step
              process.
            </p>
          </div>
        </div>

        {/* Right-side Scrolling Content */}
        <div className="steps-right-content">
          {stepsData.map((step, index) => (
            <div key={index} className="step-wrapper">
              <div className="step-card">
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Steps_5;