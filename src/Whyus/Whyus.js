import React, { useState } from "react";
import "./Whyus.css";
const Whyus = () => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 400);
  };
  return (
    <div className="Whyus">
      <div className="head">
        <div className="why">WHY US</div>
        <div style={{ color: "white" }}>
          <h1 style={{ marginTop: "20px" }}>Running Amazon Brand is</h1>
          <h1>
            <span className="H">
              Tough — <span className="highlight">We Make it Effortless.</span>
            </span>
          </h1>
        </div>
      </div>
      <div className="card-wrapper2">
        <div className="why-us">
          <div>
            <i className="fa fa-home" aria-hidden="true"></i>
          </div>
          <p className="j">Save Time. Focus on Growth.</p>
          <p className="k">
            Hand your Amazon brand to our
            <br />
            expert team and reclaim hours of your
            <br />
            day. You just focus on what matters <br />
            the most: growing your business.
          </p>
        </div>

        <div className="why-us">
          <div>
            <i className="fa fa-paper-plane" aria-hidden="true"></i>
          </div>
          <p className="j">Scalability Unlocked</p>
          <p className="k">
            Boost traffic, skyrocket conversions,
            <br />
            and drive surging sales. We'll scale <br />
            your brand and elevate your seller <br />
            rank to new heights. Seriously: Are you ready?
          </p>
        </div>

        <div className="why-us">
          <div>
            <i className="fa fa-graduation-cap" aria-hidden="true"></i>
          </div>
          <p className="j">Expertise That Drives Growth</p>
          <p className="k">
            Our expert team, armed with proven <br />
            strategies, will guide you to explosive <br />
            sales growth. We know what we're doing, <br />
            we've done it before, and now we'll
            <br />
            do it for you.
          </p>
        </div>
      </div>

      {/* <div className="card-wrapper3">
        <div
          className={`data ${clicked ? "clicked" : ""} cont`}
          onClick={handleClick}
          style={{
            backgroundImage:
              "url('https://framerusercontent.com/images/6aYCBSbe5LHo9SawSDbGz5zePE.svg?scale-down-to=2048')",
          }}
        >
          <h1 style={{ backgroundColor: "transparent" }}>
            "Data-driven demand: How one agency masters anticipatory selling"
          </h1>

          <h1 className="m" style={{ backgroundColor: "transparent" }}>
            Forbes
          </h1>
          <p className="n" style={{ backgroundColor: "transparent" }}>
            Read Article{" "}
            <i className="fa fa-arrow-right" aria-hidden="true"></i>
          </p>
        </div>
      </div> */}
    </div>
  );
};

export default Whyus;
