import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navigation/Navbar";
import Layout from "./Layout/Layout";
import CaseStudies from "./CaseStudies/Casestudies";
import Footer from "./Footer/Footer";
import CaseStudyDetails from "./CaseStudies/Components/AllCaseStudies/CaseStudyDetails";
import CallToAction from "./CallToAction/Calltoaction";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/casestudies" element={<CaseStudies />} />
          <Route path="/case-study/:slug" element={<CaseStudyDetails />} />

        </Routes>
        <Footer/>
        <CallToAction/>
      </div>
    </Router>
  );
}

export default App;
