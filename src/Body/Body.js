import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import this
import "./Body.css";
import heroimage from "../Assets/hero.jpg";
import ScaledBySection from "./ScaledBySection";

const Body = () => {
  const [showText, setShowText] = useState(false);
  const navigate = useNavigate(); // ✅ init navigate

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowText(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    navigate("/", { state: { scrollTo: "contact" } }); // ✅ same scroll logic
  };

  return (
    <div className="body">
      <div className="body-left">
        <div className={`text ${showText ? "visible" : ""}`}>
          Built to Scale.
        </div>
        {/* ✅ Space removed from the beginning of the text */}
        <div className={`here ${showText ? "visible" : ""}`}>
          Designed for Amazon
        </div>
        <div className="body-hand">
          <p className="para">
            No fluff. We’ll find your bottlenecks, remove them, and scale your
            business faster than you ever could on your own. We’ll handle all
            the heavy lifting—so you don’t have to.
          </p>
        </div>

        <div className="button-container">
          <div className="button" onClick={handleClick}>
            Speak with Our Team
          </div>
          <div className="button audit-button" onClick={handleClick}>
            Get a Free Audit
          </div>
        </div>
        <ScaledBySection />
      </div>

      <div className="body-right">
        <img src={heroimage} alt="Team work" className="right-image" />
      </div>
    </div>
  );
};

export default Body;