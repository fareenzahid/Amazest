// CaseStudies.jsx
import React from 'react';
import './CaseStudies.css';
import Hero from './Components/Hero/Hero';
import PastProjects from './Components/Projects/Projects';
import AllCaseStudies from './Components/AllCaseStudies/AllcaseStudies';

const CaseStudies = () => {
  return (
    <>
      <Hero />
      <PastProjects />
      <div id="case-studies">
        <AllCaseStudies />
      </div>
    </>
  );
};

export default CaseStudies;
