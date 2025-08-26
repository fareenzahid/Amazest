import React from 'react';
import './Navbar.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logoimage from '../Assets/logo.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navber = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -80; // Adjust based on your sticky navbar height
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
   <Navbar expand="lg" className="custom-navbar" fixed="top">
  <Container>
    <Navbar.Brand
  onClick={() => navigate('/')}
  role="button"
  className="custom-brand d-flex align-items-center"
  style={{ fontSize: '1.5rem', color: '#111', cursor: 'pointer' }}
>

      <img
        src={logoimage}
        alt="Logo"
        width="30"
        height="30"
        className="d-inline-block align-top me-2"
      />
      Amazest
    </Navbar.Brand>

    <Navbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler" />
    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="ms-auto nav-mobile-center">
        <Nav.Link onClick={() => handleScrollTo('services')} className="me-3 nav-link-custom">Services</Nav.Link>
        <Nav.Link onClick={() => handleScrollTo('results')} className="me-3 nav-link-custom">Results</Nav.Link>
        <Nav.Link as={Link} to="/casestudies" className="me-3 nav-link-custom">Case Studies</Nav.Link>
        <Nav.Link onClick={() => handleScrollTo('about')} className="me-3 nav-link-custom">About Us</Nav.Link>
        <Nav.Link onClick={() => handleScrollTo('testimonials')} className="me-3 nav-link-custom">Testimonials</Nav.Link>
        <Nav.Link onClick={() => handleScrollTo('contact')} className="me-3 nav-link-custom">Contact Us</Nav.Link>
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>

  );
};

export default Navber;
