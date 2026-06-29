import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaRegClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [validated, setValidated] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    
    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
    } else {
      setValidated(false);
      setSuccess(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <Container className="my-5 fade-in-up">
      <div className="text-center mb-5">
        <h1 className="fw-bold m-0">Contact Us</h1>
        <p className="text-secondary mt-1">Get in touch with our team for questions, suggestions, or feedback</p>
      </div>

      <Row className="g-4">
        {/* Contact Form */}
        <Col lg={7}>
          <Card className="card-custom p-4 border-0 shadow">
            <Card.Body>
              <h3 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>Send Us a Message</h3>
              
              {success && (
                <Alert variant="success" className="mb-4 border-0 text-success rounded-3" style={{ background: 'rgba(25, 135, 84, 0.1)' }}>
                  <h5 className="fw-bold alert-heading mb-1">Message Sent Successfully!</h5>
                  Thank you for reaching out. We will get back to you within 24 hours.
                </Alert>
              )}

              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group controlId="formName">
                      <Form.Label className="fw-semibold text-secondary">Full Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="py-2 border-secondary-subtle shadow-none"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
                    <Form.Group controlId="formEmail">
                      <Form.Label className="fw-semibold text-secondary">Email Address</Form.Label>
                      <Form.Control
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="py-2 border-secondary-subtle shadow-none"
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide a valid email.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3" controlId="formSubject">
                  <Form.Label className="fw-semibold text-secondary">Subject</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Feedback / Business Inquiry / Bug Report"
                    className="py-2 border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide a subject.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label className="fw-semibold text-secondary">Message</Form.Label>
                  <Form.Control
                    required
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please write your message.
                  </Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="btn-custom py-2 px-4 d-flex align-items-center gap-2">
                  <FaPaperPlane size={14} /> Send Message
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Contact Info Cards */}
        <Col lg={5}>
          <div className="d-flex flex-column gap-4 h-100">
            <Card className="card-custom border-0 shadow flex-fill">
              <Card.Body className="p-4 d-flex align-items-start gap-3">
                <div 
                  className="rounded-circle p-3 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(94, 93, 240, 0.1)', color: 'var(--primary-color)', minWidth: '55px', height: '55px' }}
                >
                  <FaMapMarkerAlt size={22} />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Our Location</h5>
                  <p className="text-secondary mb-0">FPT University, Hoa Lac Hi-Tech Park, Hanoi, Vietnam</p>
                </div>
              </Card.Body>
            </Card>

            <Card className="card-custom border-0 shadow flex-fill">
              <Card.Body className="p-4 d-flex align-items-start gap-3">
                <div 
                  className="rounded-circle p-3 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(255, 71, 126, 0.1)', color: 'var(--secondary-color)', minWidth: '55px', height: '55px' }}
                >
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Phone Number</h5>
                  <p className="text-secondary mb-1">Office: +84 (24) 7300 1866</p>
                  <p className="text-secondary mb-0">Support: +84 (24) 7300 5555</p>
                </div>
              </Card.Body>
            </Card>

            <Card className="card-custom border-0 shadow flex-fill">
              <Card.Body className="p-4 d-flex align-items-start gap-3">
                <div 
                  className="rounded-circle p-3 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(94, 93, 240, 0.1)', color: 'var(--primary-color)', minWidth: '55px', height: '55px' }}
                >
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Email Address</h5>
                  <p className="text-secondary mb-1">info@quizzyportal.fpt.edu.vn</p>
                  <p className="text-secondary mb-0">support@quizzyportal.fpt.edu.vn</p>
                </div>
              </Card.Body>
            </Card>

            <Card className="card-custom border-0 shadow flex-fill">
              <Card.Body className="p-4 d-flex align-items-start gap-3">
                <div 
                  className="rounded-circle p-3 d-flex align-items-center justify-content-center"
                  style={{ background: 'rgba(255, 71, 126, 0.1)', color: 'var(--secondary-color)', minWidth: '55px', height: '55px' }}
                >
                  <FaRegClock size={22} />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Working Hours</h5>
                  <p className="text-secondary mb-1">Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p className="text-secondary mb-0">Saturday: 8:00 AM - 12:00 PM</p>
                </div>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
