import React from 'react';
import { Container, Row, Col, Carousel, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBrain, FaNewspaper, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="fade-in-up">
      {/* Hero Carousel Section */}
      <Container className="mt-4">
        <Carousel className="hero-carousel" interval={5000} pause="hover">
          <Carousel.Item>
            <div className="carousel-img-container">
              <img src="/images/slide1.jpg" alt="First Slide" />
              <div className="carousel-overlay"></div>
            </div>
            <div className="carousel-caption-custom">
              <h3>Challenge Your Brain</h3>
              <p>Test your knowledge with our fun and interactive quizzes! From general topics to culinary masteries, we have it all.</p>
              <Link to="/quiz">
                <Button className="btn-custom mt-3">Start Quiz Now</Button>
              </Link>
            </div>
          </Carousel.Item>
          
          <Carousel.Item>
            <div className="carousel-img-container">
              <img src="/images/slide2.jpg" alt="Second Slide" />
              <div className="carousel-overlay"></div>
            </div>
            <div className="carousel-caption-custom">
              <h3>Stay Updated</h3>
              <p>Get the latest culinary and lifestyle news. Read about trends, new menus, and exciting holiday feast ideas.</p>
              <Link to="/news">
                <Button className="btn-custom mt-3">Read News</Button>
              </Link>
            </div>
          </Carousel.Item>
          
          <Carousel.Item>
            <div className="carousel-img-container">
              <img src="/images/slide3.jpg" alt="Third Slide" />
              <div className="carousel-overlay"></div>
            </div>
            <div className="carousel-caption-custom">
              <h3>Get In Touch</h3>
              <p>Have questions or suggestions? We value your feedback. Contact our team anytime for collaboration or inquiries.</p>
              <Link to="/contact">
                <Button className="btn-custom mt-3">Contact Us</Button>
              </Link>
            </div>
          </Carousel.Item>
        </Carousel>
      </Container>

      {/* Main Feature Cards Section */}
      <Container className="my-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold">Welcome to QuizzyPortal</h1>
          <p className="text-secondary max-width-600 mx-auto" style={{ fontSize: '1.2rem' }}>
            Your one-stop destination for fun knowledge testing and the most trending culinary updates. Discover what's new today!
          </p>
        </div>

        <Row className="g-4 justify-content-center">
          <Col md={5}>
            <Card className="card-custom text-center p-4">
              <Card.Body className="d-flex flex-column align-items-center">
                <div 
                  className="rounded-circle p-4 mb-4 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(94, 93, 240, 0.1)', color: 'var(--primary-color)', width: '80px', height: '80px' }}
                >
                  <FaBrain size={40} />
                </div>
                <Card.Title className="card-title-custom fs-3">Interactive Quiz</Card.Title>
                <Card.Text className="card-text-custom mb-4">
                  Take dynamic quizzes, track your progress, and see how well you know food, culture, and more. Instant results guaranteed!
                </Card.Text>
                <Link to="/quiz" className="mt-auto">
                  <Button className="btn-custom d-flex align-items-center gap-2">
                    Start Quiz <FaArrowRight size={14} />
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={5}>
            <Card className="card-custom text-center p-4">
              <Card.Body className="d-flex flex-column align-items-center">
                <div 
                  className="rounded-circle p-4 mb-4 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(255, 71, 126, 0.1)', color: 'var(--secondary-color)', width: '80px', height: '80px' }}
                >
                  <FaNewspaper size={40} />
                </div>
                <Card.Title className="card-title-custom fs-3">Latest News</Card.Title>
                <Card.Text className="card-text-custom mb-4">
                  Browse through exciting food stories, brand menu releases, and interesting culinary events worldwide. Updated daily.
                </Card.Text>
                <Link to="/news" className="mt-auto">
                  <Button className="btn-custom d-flex align-items-center gap-2" style={{ background: 'linear-gradient(135deg, var(--secondary-color) 0%, var(--secondary-hover) 100%)', boxShadow: '0 4px 6px rgba(255, 71, 126, 0.25)' }}>
                    Read Articles <FaArrowRight size={14} />
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
