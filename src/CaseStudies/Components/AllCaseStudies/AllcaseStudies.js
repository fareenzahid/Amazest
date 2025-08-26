import CaseStudySection from './AllCaseStudiesSection';
import caseStudiesData from './Data';
const AllCaseStudies = () => {
  return (
    <div>
      {caseStudiesData.map((study, index) => (
        <CaseStudySection 
          key={index}
          title={study.title}
          description={study.description}
          stats={study.stats}
          imageSrc={study.imageSrc}
          imageOnLeft={index % 2 === 1}
              details={study.details} 
        />
      ))}
    </div>
  );
};

export default AllCaseStudies;
