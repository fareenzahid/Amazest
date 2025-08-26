import React, { useState } from "react";
import "./Questions.css";
import { accordionData } from "../data/Data";

const Questions = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="questions">
      <div className="head">
        <h1>
          Got <span className="text-[#ff971e]">Questions?</span>
        </h1>
        <p>Here’s what you’ll get:</p>
      </div>

      <div className="accordion">
        {accordionData.map((item, index) => (
          <div
            key={index}
            className={`accordion-item ${
              activeIndex === index ? "active" : ""
            }`}
          >
            <div
              className="accordion-title"
              onClick={() => toggleAccordion(index)}
            >
              <h5>{item.title}</h5>
              <span style={{ color: "#ff9426" }}>
                {activeIndex === index ? "-" : "+"}
              </span>
            </div>
            {activeIndex === index && (
              <div className="accordion-content">
                <p>{item.desc}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questions;
