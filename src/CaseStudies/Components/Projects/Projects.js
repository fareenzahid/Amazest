import React, { useState, useEffect, useRef } from 'react';
import './Projects.css';

const PastProjects = () => {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const target = 100;
        const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          let currentCount = 0;
          const duration = 2000; 
          const stepTime = Math.abs(Math.floor(duration / target)); 
          const timer = setInterval(() => {
            currentCount += 1;
            setCount(currentCount);

            // When the count reaches the target, stop the interval
            if (currentCount === target) {
              clearInterval(timer);
            }
          }, stepTime);

          // 4. Stop observing after the animation has been triggered once.
          observer.unobserve(sectionRef.current);
        }
      },
      {
        // Trigger the observer when 50% of the section is visible.
        threshold: 0.5,
      }
    );

    // Start observing the section element.
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // 5. Cleanup function: stop observing if the component is unmounted.
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []); // The empty array ensures this effect runs only once.

  return (
    // We attach the ref to our section here.
    <section ref={sectionRef} className="projects-section-dark">
      <div className="projects-container-dark">
        <div className="text-content-dark">
          <h2 className="projects-heading-dark">Our Past Projects</h2>
          <p className="projects-description-dark">
            Let us help you stand out in the crowded Amazon marketplace with our 
            proven approach to digital marketing and customer experience. Witness 
            the success stories yourself.
          </p>
        </div>
        
        <div className="stats-content-dark">
          {/* The number now comes from our animated 'count' state */}
          <span className="stat-number-dark">{count}+</span>
          <span className="stat-label-dark">Projects Completed</span>
        </div>
      </div>
    </section>
  );
};

export default PastProjects;