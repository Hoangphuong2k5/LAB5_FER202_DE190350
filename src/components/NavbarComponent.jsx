import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FaMoon, FaSun, FaBrain } from 'react-icons/fa';

const NavbarComponent = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <Navbar collapseOnSelect expand="lg" variant="dark" className="navbar-custom sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="navbar-brand-custom">
          <FaBrain style={{ color: '#FF477E' }} />
          <span>QuizzyPortal</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="responsive-navbar-nav" className="border-0" />
        
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={NavLink} to="/" end className="nav-link-custom">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/news" className="nav-link-custom">
              News
            </Nav.Link>
            <Nav.Link as={NavLink} to="/quiz" className="nav-link-custom">
              Quiz
            </Nav.Link>
            <Nav.Link as={NavLink} to="/create-quiz" className="nav-link-custom">
              Create Quiz
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className="nav-link-custom">
              Contact
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className="nav-link-custom">
              About
            </Nav.Link>
            
            <Button 
              variant="outline-light" 
              onClick={toggleTheme} 
              className="ms-lg-3 mt-2 mt-lg-0 border-0 rounded-circle p-2 d-flex align-items-center justify-content-center"
              style={{ width: '40px', height: '40px', background: 'rgba(255, 255, 255, 0.08)' }}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
