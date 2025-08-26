import React from "react";
import "./Testimonals.css";
import {
  GigaBrandsData,
  RegularAgenciesData,
  testimonalsData,
} from "../data/Data";
const Testimonals = () => {
  return (
    <>
      <div className="testimonals">
        <div className="head">
          <button className="bg-white">CUSTOMER STORIES</button>
          <h1>
            Why Our Clients <span className="text-[#ff971e]">Trust Us</span>
          </h1>
        </div>

        <div className="testimonals-all">
          {testimonalsData.map((data) => (
            <div className="testimonial-card" key={data.id}>
              <div
                className="testimonial-header"
                style={{ backgroundColor: "transparent" }}
              >
                <img src={data.img} alt="Motti" className="user-img" />
                <div
                  className="user-info"
                  style={{ backgroundColor: "transparent" }}
                >
                  <h3
                    className="user-name"
                    style={{ backgroundColor: "transparent" }}
                  >
                    {data.name}
                  </h3>
                  <p
                    className="user-company"
                    style={{ backgroundColor: "transparent" }}
                  >
                    {data.title}
                  </p>
                </div>
              </div>

              <div
                className="testimonial-quote"
                style={{ backgroundColor: "transparent" }}
              >
                <span
                  className="quote-icon"
                  style={{ backgroundColor: "transparent" }}
                >
                  “
                </span>
                <p
                  style={{
                    backgroundColor: "white",
                    padding: "6px",
                    marginTop: "20px",
                  }}
                >
                  {data.desc}
                </p>
                <span
                  className="quote-icon quote-right"
                  style={{ backgroundColor: "transparent" }}
                >
                  ”
                </span>
              </div>

              {/* <div className="testimonial-video">
                {data.vid && (
                  <div className="video-wrapper">
                    <iframe
                      src={data.vid}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
              </div> */}
            </div>
          ))}
        </div>
      </div>

      <div className="teams" id="services">
        <div className="head">
          <button className="bg-black text-white">WHY WE ARE DIFFERENT</button>
          <h1 className="color">Save Time, Scale Fast </h1>
          <h1>With A Team of Experts</h1>
        </div>

        {/* Containers */}
        <div className="container">
          {/* 1st Cont */}
          <div className="cont1">
            <h3 style={{ backgroundColor: "transparent" }}>Regular Agencies</h3>

            {/* Lines */}
            <div style={{ marginTop: "30px", backgroundColor: "transparent" }}>
              {RegularAgenciesData.map((data, index) => (
                <div
                  className="lines"
                  key={index}
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <p
                    style={{
                      backgroundColor: "transparent",
                      color: "red",
                      fontSize: "22px",
                    }}
                  >
                    X
                  </p>
                  <p style={{ backgroundColor: "transparent" }}>{data.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2nd Cont */}
          <div className="cont1" style={{ border: "2px solid rgb(23, 224, 239)" }}>
            <h3 style={{ backgroundColor: "transparent" }}>Amazest</h3>

            {/* Lines */}
            <div style={{ marginTop: "30px", backgroundColor: "transparent" }}>
              {GigaBrandsData.map((data, index) => (
                <div
                  key={index}
                  className="lines"
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <p
                    style={{
                      backgroundColor: "transparent",
                      color: "rgb(23, 224, 239)",
                      fontWeight: "bold",
                      fontSize: "22px",
                    }}
                  >
                    ✓
                  </p>
                  <p
                    style={{                  
                     fontSize: "18px",
                      lineHeight: "1.4",
                    }}
                    dangerouslySetInnerHTML={{ __html: data.title }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Amazon Needs */}
        <section className="what-we-do">
          <div className="centered-content">
            <button className="section-badge">WHAT WE DO</button>
            <h1 className="text-white">
              <span className="highlight">100% Dedicated</span> <br /> To All
              Your Amazon Needs
            </h1>

            <div className="services-grid">
              {/* Card 1 */}
              <div className="service-card">
                <div
                  className="icon"
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  📝
                </div>
                <h3
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  Amazon PPC Advertising
                </h3>
                <ul
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Targeted campaigns that maximize ROI.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Data-driven insights to cut wasted ad spend.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Increase traffic and boost conversions.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Build strong connections with customers.
                  </li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="service-card">
                <div
                  className="icon"
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  📦
                </div>
                <h3
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  Amazon Product Optimization
                </h3>
                <ul
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    High-converting product listing optimization.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Strategic keywords for better ranking.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Image and content enhancements.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Continuous testing to improve performance.
                  </li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="service-card">
                <div
                  className="icon"
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  👥
                </div>
                <h3
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  Account Management
                </h3>
                <ul
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Expert tracking of KPIs (e.g., CVR, ACoS).
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Dedicated team monitoring account health.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Insights to boost visibility and sales rankings.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Scalable strategies for long-term growth.
                  </li>
                </ul>
              </div>

              {/* Card 4 */}
              <div className="service-card">
                <div
                  className="icon"
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  💡
                </div>
                <h3
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  Analytics & Strategic Solutions
                </h3>
                <ul
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Real-time adjustments to ad campaigns.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    In-depth competitor analysis for positioning.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Conversion tracking and insights.
                  </li>
                  <li
                    style={{
                      backgroundColor: "transparent",
                    }}
                  >
                    Actionable reports with clear visualizations.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Testimonals;
