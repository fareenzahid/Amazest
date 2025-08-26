import "./Layout.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Body from "../Body/Body";
import Succeed from "../Succeed/Succeed";
import RealWorld from "../RealWorld/RealWorld";
import Whyus from "../Whyus/Whyus";
import Footer from "../Footer/Footer";
import Testimonals from "../testimonals/Testimonals";
import Steps_5 from "../5Steps/Steps_5";
// import CheckoutContent from "../checkoutContent/CheckoutContent";
import Questions from "../questions/Questions";
import AmazonHacks from "../amazonHacks/AmazonHacks";

function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        const yOffset = -80; // Same offset as navbar height
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        setTimeout(() => {
          window.scrollTo({ top: y, behavior: "smooth" });
        }, 100); // Delay for DOM to load
      }
    }
  }, [location]);
// rgb(23, 224, 239)
  return (
    <div className="page-wrapper">
      <div id="home">
        <Body />
      </div>

      <Succeed />

      <div id="results">
        <RealWorld />
      </div>

      <div id="about">
        <Whyus />
      </div>

      <div id="testimonials">
        <Testimonals />
      </div>

      <Steps_5 />
      {/* <CheckoutContent /> */}
      <div id="faqs">
        {" "}
        <Questions />
      </div>
      <div id="contact">
        <AmazonHacks />{" "}
      </div>

      {/* <Footer /> */}
    </div>
  );
}

export default Layout;
