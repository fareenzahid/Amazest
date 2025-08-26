import React, { useEffect, useState, useRef } from "react";
import "./Succeed.css";

const Succeed = () => {
  const sectionRef = useRef(null);

  const [startAnimation, setStartAnimation] = useState(false);
  const [number, setNumber] = useState(0);
  const [percent, setPercent] = useState(0);
  const [amazonNumber, setAmazonNumber] = useState(0);

  const total = 181621117;
  const percentTarget = 97;
  const amazonTarget = 6200000;

  // ➤ Observer to detect scroll in/out
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
        } else {
          // Reset everything when it leaves viewport
          setStartAnimation(false);
          setNumber(0);
          setPercent(0);
          setAmazonNumber(0);
        }
      },
      { threshold: 0.5 }
    );

    const section = sectionRef.current;
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  // ➤ Animations (same as before)
  useEffect(() => {
    if (startAnimation && number < total) {
      const inc = Math.ceil(total / 80);
      const timer = setTimeout(() => {
        setNumber((prev) => (prev + inc > total ? total : prev + inc));
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [number, startAnimation]);

  useEffect(() => {
    if (startAnimation && percent < percentTarget) {
      const timer = setTimeout(() => {
        setPercent((prev) => prev + 1);
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [percent, startAnimation]);

  useEffect(() => {
    if (startAnimation && amazonNumber < amazonTarget) {
      const inc = Math.ceil(amazonTarget / 100);
      const timer = setTimeout(() => {
        setAmazonNumber((prev) =>
          prev + inc > amazonTarget ? amazonTarget : prev + inc
        );
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [amazonNumber, startAnimation]);

  return (
    <div className="succeed" ref={sectionRef}>
      <div className="baloon">SUCCESS IN NUMBERS</div>

      <h1 className="hi">
        After Serving <span className="highlight">50+ Brands…</span>
      </h1>

      <div className="card-wrapper">
        <div className="number-card">
          <p className="amount">
            ${number.toLocaleString()}+<br />
            <span className="spec">Generated on Amazon</span>
          </p>
        </div>

        <div className="number-card">
          <p className="amount">
            {percent}%+
            <br />
            <span className="spec">Client retention at 9 months</span>
          </p>
        </div>

        <div className="number-card">
          <p className="amount">
            ${amazonNumber.toLocaleString()}+<br />
            <span className="spec">Managed in adspend</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Succeed;
