import React from "react";
import { FaStar } from "react-icons/fa";
import "./ScaledBySection.css";

const ScaledBySection = () => {
  const avatars = [
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/45.jpg",
    "https://randomuser.me/api/portraits/women/46.jpg",
  ];

  return (
    <div className="scaled-section">
      <div className="avatars">
        {avatars.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`user-${index}`}
            className="avatar-img"
            style={{ left: `${index * 20}px`, zIndex: avatars.length - index }}
          />
        ))}
      </div>

      <div className="star-text-wrapper">
        <div className="stars">
          {[...Array(5)].map((_, index) => (
            <FaStar key={index} className="star" />
          ))}
        </div>
        <div className="text-star">50+ Scaled By Our Systems</div>
      </div>
    </div>
  );
};

export default ScaledBySection;
