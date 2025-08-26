import React from 'react';
import { useParams } from 'react-router-dom';
import caseStudiesData from './Data';
import './CaseStudyDetails.css';

const CaseStudyDetails = () => {
  const { slug } = useParams();

  const study = caseStudiesData.find(
    (item) =>
      item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === slug
  );

  if (!study) return <p className="not-found">Case study not found.</p>;

  const renderSection = (title, data) => (
    data?.length > 0 && (
      <div className="csd-section">
        <h3 className="csd-subtitle">{title}</h3>
        <ul>
          {data.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    )
  );

  return (
    <div className="csd-wrapper">
      <div className="csd-container">
        <h1 className="csd-title">{study.title}</h1>

        <img src={study.imageSrc} alt={study.title} className="csd-image" />

        <p className="csd-description">{study.description}</p>

        {study.intro && (
          <div className="csd-section">
            <h3 className="csd-subtitle">Introduction</h3>
            <p>{study.intro}</p>
          </div>
        )}

        {renderSection('Challenges', study.challenges)}
        {renderSection('Strategies', study.strategies)}
        {renderSection('Execution', study.execution)}
        {renderSection('Results', study.results)}
        {renderSection('Key Takeaways', study.takeaways)}

        {study.details?.length > 0 && (
          <div className="csd-section">
            <h3 className="csd-subtitle">Additional Details</h3>
            <ul className="csd-details">
              {study.details.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="csd-stats">
          {study.stats.map((s, i) => (
            <div key={i} className="csd-stat-box">
              <span className="csd-stat-value">{s.value}</span>
              <span className="csd-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {study.quote && (
          <div className="csd-quote">
            <blockquote>"{study.quote}"</blockquote>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseStudyDetails;
