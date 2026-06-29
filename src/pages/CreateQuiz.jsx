import React, { useState } from 'react';
import { Container, Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaArrowLeft, FaCheck } from 'react-icons/fa';

const DEFAULT_QUESTIONS = [
  {
    id: 1,
    text: 'Which country is credited with the creation of Pizza?',
    options: ['France', 'Italy', 'Greece', 'United States'],
    correctAnswer: 'Italy',
  },
  {
    id: 2,
    text: 'What is the main ingredient of traditional Japanese Miso soup?',
    options: ['Tofu', 'Fermented Soybean Paste', 'Seaweed', 'Fish Stock'],
    correctAnswer: 'Fermented Soybean Paste',
  },
  {
    id: 3,
    text: 'Which baking ingredient causes bread dough to rise?',
    options: ['Baking Powder', 'Baking Soda', 'Yeast', 'Cornstarch'],
    correctAnswer: 'Yeast',
  },
  {
    id: 4,
    text: 'What is tadka, commonly used in South Asian cooking?',
    options: [
      'A cooking technique of tempering spices in hot oil',
      'A type of clay oven',
      'A marinade for salmon fillets',
      'A special variety of lentils',
    ],
    correctAnswer: 'A cooking technique of tempering spices in hot oil',
  },
  {
    id: 5,
    text: 'Which Thanksgiving dessert is traditionally made with a spiced custard filling in a pastry crust?',
    options: ['Apple Pie', 'Pumpkin Pie', 'Pecan Pie', 'Cherry Pie'],
    correctAnswer: 'Pumpkin Pie',
  },
];

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    text: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correctAnswer: '',
  });

  const [validated, setValidated] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      
      // If we are modifying options, we need to ensure the correct answer choice remains valid.
      // If the correct answer matches the OLD value of an option, we might need to reset or sync it.
      // But keeping it simple: just let user select correct answer after typing options.
      return updated;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false || !formData.correctAnswer) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(false);

    // Retrieve current questions
    let currentQuestions = [];
    const saved = localStorage.getItem('quizQuestions');
    if (saved) {
      try {
        currentQuestions = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }

    if (!Array.isArray(currentQuestions) || currentQuestions.length === 0) {
      currentQuestions = [...DEFAULT_QUESTIONS];
    }

    // Build new question object
    const newQuestion = {
      id: currentQuestions.length + 1,
      text: formData.text.trim(),
      options: [
        formData.option1.trim(),
        formData.option2.trim(),
        formData.option3.trim(),
        formData.option4.trim(),
      ],
      correctAnswer: formData.correctAnswer,
    };

    // Save back to localStorage
    localStorage.setItem('quizQuestions', JSON.stringify([...currentQuestions, newQuestion]));

    setSuccess(true);
    
    // Redirect after 1.5s
    setTimeout(() => {
      navigate('/quiz');
    }, 1500);
  };

  // Helper to get selected text for options
  const optionValues = [
    formData.option1.trim(),
    formData.option2.trim(),
    formData.option3.trim(),
    formData.option4.trim(),
  ].filter(val => val !== '');

  return (
    <Container className="my-5 fade-in-up" style={{ maxWidth: '750px' }}>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button 
          variant="outline-secondary" 
          onClick={() => navigate('/quiz')}
          className="btn-secondary-custom rounded-circle p-2 d-flex align-items-center justify-content-center"
          style={{ width: '40px', height: '40px' }}
        >
          <FaArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="fw-bold m-0 fs-2">Create Custom Question</h1>
          <p className="text-secondary m-0">Add your own questions to the interactive quiz portal</p>
        </div>
      </div>

      <Card className="card-custom p-4 border-0 shadow">
        <Card.Body>
          {success && (
            <Alert variant="success" className="mb-4 border-0 text-success rounded-3 d-flex align-items-center gap-2" style={{ background: 'rgba(25, 135, 84, 0.1)' }}>
              <FaCheck size={18} />
              <div>
                <span className="fw-bold">Question Created!</span> Redirecting you to the Quiz page...
              </div>
            </Alert>
          )}

          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formQuestionText">
              <Form.Label className="fw-semibold text-secondary">Question Text</Form.Label>
              <Form.Control
                required
                type="text"
                name="text"
                value={formData.text}
                onChange={handleChange}
                placeholder="e.g., What is the main ingredient of Guacamole?"
                className="py-2 border-secondary-subtle shadow-none"
              />
              <Form.Control.Feedback type="invalid">
                Please enter the question text.
              </Form.Control.Feedback>
            </Form.Group>

            <Row className="g-3 mb-4">
              <Col md={6}>
                <Form.Group controlId="formOption1">
                  <Form.Label className="fw-semibold text-secondary">Option A</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="option1"
                    value={formData.option1}
                    onChange={handleChange}
                    placeholder="Option A"
                    className="py-2 border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide Option A.
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group controlId="formOption2">
                  <Form.Label className="fw-semibold text-secondary">Option B</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="option2"
                    value={formData.option2}
                    onChange={handleChange}
                    placeholder="Option B"
                    className="py-2 border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide Option B.
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group controlId="formOption3">
                  <Form.Label className="fw-semibold text-secondary">Option C</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="option3"
                    value={formData.option3}
                    onChange={handleChange}
                    placeholder="Option C"
                    className="py-2 border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide Option C.
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group controlId="formOption4">
                  <Form.Label className="fw-semibold text-secondary">Option D</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    name="option4"
                    value={formData.option4}
                    onChange={handleChange}
                    placeholder="Option D"
                    className="py-2 border-secondary-subtle shadow-none"
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide Option D.
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-4" controlId="formCorrectAnswer">
              <Form.Label className="fw-semibold text-secondary">Select Correct Answer</Form.Label>
              <Form.Select
                required
                name="correctAnswer"
                value={formData.correctAnswer}
                onChange={handleChange}
                className="py-2 border-secondary-subtle shadow-none"
              >
                <option value="">-- Choose the correct option --</option>
                {optionValues.map((opt, idx) => (
                  <option key={idx} value={opt}>
                    {opt}
                  </option>
                ))}
              </Form.Select>
              {validated && !formData.correctAnswer && (
                <div className="text-danger mt-1" style={{ fontSize: '0.875em' }}>
                  Please select which option is correct.
                </div>
              )}
            </Form.Group>

            <div className="d-flex justify-content-end gap-3">
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate('/quiz')}
                className="btn-secondary-custom py-2 px-4"
              >
                Cancel
              </Button>
              <Button type="submit" className="btn-custom py-2 px-4 d-flex align-items-center gap-2">
                <FaPlus size={14} /> Add Question
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CreateQuiz;
