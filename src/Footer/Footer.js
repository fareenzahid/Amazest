import React from "react";
import "./Footer.css";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTo = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -80; // Adjust based on sticky navbar height
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="footer">
      <h1>Amazest</h1>
      <div className="links">
        <p onClick={() => handleScrollTo("whyus")}>Why Us?</p>
        <p onClick={() => handleScrollTo("results")}>Results</p>
        <p onClick={() => handleScrollTo("testimonials")}>Testimonials</p>
        <p onClick={() => handleScrollTo("services")}>Services</p>
        <p onClick={() => handleScrollTo("faqs")}>FAQs</p>
        <p onClick={() => handleScrollTo("privacy")}>Privacy Policy</p>
        <p onClick={() => handleScrollTo("contact")}>Contact Us</p>
      </div>
      <p>
        This site is not a part of the Amazon website or Amazon Inc. Additionally, this site is NOT endorsed by Amazon in any way. AMAZON is a trademark of Amazon Inc.
      </p>
      <p>
         Earnings and performance representations made by Amazest,
        webuildAmazest.com, and its services, programs, or promotions
        (collectively, "Amazest Systems") are aspirational examples of
        potential results. The success of Amazest clients, testimonials, and
        other examples provided represent exceptional outcomes and are not
        intended as guarantees that you or others will achieve the same results.
        Individual results will vary and depend on factors including, but not
        limited to, your business’s capacity, work ethic, Amazon selling
        experience, skill set, commitment to implementing Amazest Systems,
        economic conditions, and the inherent risks of running an Amazon
        business. Amazest does not guarantee any specific outcomes or
        success.
      </p>
    </div>
  );
};

export default Footer;
