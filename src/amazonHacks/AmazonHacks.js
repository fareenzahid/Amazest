import React, { useEffect } from "react";
import "./AmazonHacks.css";

const AmazonHacks = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="amazon">
      <div
        className="calendly-inline-widget"
        data-url="https://calendly.com/jaffrihur558/30min"
        style={{ minWidth: "320px", height: "700px" }}
      ></div>
    </div>
  );
};

export default AmazonHacks;
