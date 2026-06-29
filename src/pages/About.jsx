import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaGraduationCap, FaCode, FaPaintBrush, FaAward } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Amber',
    role: 'Lead Developer',
    description: 'Specializes in frontend architecture, state design patterns, and SPA routing.',
    icon: <FaCode size={30} />,
    color: 'var(--primary-color)',
    bg: 'rgba(94, 93, 240, 0.1)',
  },
  {
    name: 'Sophia Smith',
    role: 'UI/UX Designer',
    description: 'Crafted the premium dark and light layouts, responsive grids, and sleek color palettes.',
    icon: <FaPaintBrush size={26} />,
    color: 'var(--secondary-color)',
    bg: 'rgba(255, 71, 126, 0.1)',
  },
  {
    name: 'Kevin Vance',
    role: 'Content Curator',
    description: 'Gathers trending news articles and designs challenging, fun quiz questions for users.',
    icon: <FaAward size={30} />,
    color: '#eab308',
    bg: 'rgba(234, 179, 8, 0.1)',
  },
];

const About = () => {
  return (
    <Container className="my-5 fade-in-up">
      {/* Introduction */}
      <div className="text-center mb-5">
        <h1 className="fw-bold m-0">About QuizzyPortal</h1>
        <p className="text-secondary mt-1">Discover the story behind our online quiz and news platform</p>
      </div>

      <Row className="g-5 align-items-center mb-5">
        <Col lg={6}>
          <h2 className="fw-bold mb-3">Our Mission</h2>
          <p className="text-secondary fs-5 mb-4" style={{ lineHeight: '1.7' }}>
            At QuizzyPortal, we believe that learning should be engaging, interactive, and fun. 
            We combine high-quality culinary news with mind-stimulating quizzes to create an immersive portal where readers can check their knowledge on recent trends.
          </p>
          <p className="text-secondary mb-4" style={{ lineHeight: '1.7' }}>
            Built using modern web technologies like **React Router** for instant page transitions and **React Bootstrap** for premium responsiveness, this application demonstrates professional design and smooth front-end architectures.
          </p>
          
          <div className="d-flex align-items-center gap-3 p-3 bg-light bg-opacity-10 rounded-3 border border-secondary-subtle">
            <div className="text-primary"><FaGraduationCap size={40} /></div>
            <div>
              <div className="fw-bold">FER202 Front-End Frameworks</div>
              <div className="text-secondary" style={{ fontSize: '0.9rem' }}>FPT University Course Project - Lab Assignment 5</div>
            </div>
          </div>
        </Col>
        
        <Col lg={6}>
          <div className="position-relative p-4 rounded-4" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
            <h4 className="fw-bold mb-3 text-primary">Core Application Values</h4>
            
            <div className="mb-4">
              <div className="fw-bold fs-5 mb-1">⚡ Instant Transitions</div>
              <p className="text-secondary" style={{ fontSize: '0.95rem' }}>Using React Router to avoid server-side reloads and load pages instantly.</p>
            </div>
            
            <div className="mb-4">
              <div className="fw-bold fs-5 mb-1">✨ Elegant Aesthetic</div>
              <p className="text-secondary" style={{ fontSize: '0.95rem' }}>Providing glassmorphism, responsive sliders, transitions, and theme triggers.</p>
            </div>
            
            <div>
              <div className="fw-bold fs-5 mb-1">🎯 Accurate Scoring</div>
              <p className="text-secondary" style={{ fontSize: '0.95rem' }}>Dynamic quiz cards showing progress bars and review feedback at the end.</p>
            </div>
          </div>
        </Col>
      </Row>

      {/* Team Showcase */}
      <div className="my-5 pt-4">
        <h2 className="fw-bold text-center mb-5">Meet Our Team</h2>
        <Row className="g-4">
          {teamMembers.map((member, index) => (
            <Col key={index} md={4}>
              <Card className="card-custom text-center p-4">
                <Card.Body className="d-flex flex-column align-items-center">
                  <div 
                    className="rounded-circle p-3 mb-4 d-flex align-items-center justify-content-center"
                    style={{ background: member.bg, color: member.color, width: '65px', height: '65px' }}
                  >
                    {member.icon}
                  </div>
                  <Card.Title className="fw-bold fs-4 mb-1">{member.name}</Card.Title>
                  <Card.Subtitle className="text-primary mb-3" style={{ fontSize: '0.95rem' }}>{member.role}</Card.Subtitle>
                  <Card.Text className="card-text-custom">
                    {member.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default About;
