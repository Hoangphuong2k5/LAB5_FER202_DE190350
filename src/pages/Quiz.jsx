import React, { useState } from 'react';
import { Container, Button, ProgressBar, Card } from 'react-bootstrap';
import { FaCheck, FaTimes, FaRedo, FaAward, FaArrowRight, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';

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

const Quiz = () => {
  const [questions] = useState(() => {
    const saved = localStorage.getItem('quizQuestions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse quizQuestions from localStorage:', e);
      }
    }
    localStorage.setItem('quizQuestions', JSON.stringify(DEFAULT_QUESTIONS));
    return DEFAULT_QUESTIONS;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [answersHistory, setAnswersHistory] = useState([]);

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;

  const handleSelectAnswer = (option) => {
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswersHistory((prev) => [
      ...prev,
      {
        questionText: currentQuestion.text,
        selected: selectedOption,
        correct: currentQuestion.correctAnswer,
        isCorrect,
      },
    ]);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
    setAnswersHistory([]);
  };

  return (
    <Container className="my-5 fade-in-up">
      <div className="text-center mb-4">
        <h1 className="fw-bold m-0">Food & Cooking Quiz</h1>
        <p className="text-secondary mt-1">Test your culinary knowledge based on recent trends and recipes</p>
      </div>

      {!isFinished ? (
        <div className="quiz-container">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="text-secondary fw-semibold">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="text-secondary fw-semibold">Score: {score}</span>
          </div>

          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${progress}%` }}></div>
          </div>

          {currentQuestion ? (
            <QuestionCard
              question={currentQuestion}
              selectedAnswer={selectedOption}
              onSelectAnswer={handleSelectAnswer}
              isSubmitted={isSubmitted}
            />
          ) : (
            <div className="text-center py-4">No questions found. Please add some questions first!</div>
          )}

          <div className="d-flex justify-content-between align-items-center mt-4">
            <Link to="/create-quiz">
              <Button className="btn-secondary-custom d-inline-flex align-items-center gap-2">
                <FaPlus size={12} /> Add Custom Question
              </Button>
            </Link>

            <div className="d-flex gap-3">
              {!isSubmitted ? (
                <Button
                  className="btn-custom py-2 px-4"
                  disabled={!selectedOption}
                  onClick={handleSubmitAnswer}
                >
                  Submit Answer
                </Button>
              ) : (
                <Button
                  className="btn-custom py-2 px-4 d-flex align-items-center gap-2"
                  onClick={handleNext}
                >
                  {currentIndex === questions.length - 1 ? 'View Results' : 'Next Question'}{' '}
                  <FaArrowRight size={14} />
                </Button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="quiz-container text-center py-5">
          <div 
            className="rounded-circle p-4 mb-4 d-inline-flex align-items-center justify-content-center"
            style={{ background: 'rgba(94, 93, 240, 0.1)', color: 'var(--primary-color)', width: '100px', height: '100px' }}
          >
            <FaAward size={50} />
          </div>
          <h2 className="fw-bold mb-2">Quiz Completed!</h2>
          <p className="text-secondary mb-4">Great effort! Here is how you performed.</p>

          <div className="fs-1 fw-bold text-primary mb-2">
            {score} / {questions.length}
          </div>
          <div className="fs-5 fw-semibold mb-5 text-secondary">
            Your Score: {Math.round((score / questions.length) * 100)}%
          </div>

          {/* Answer Breakdown */}
          <div className="text-start mb-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h4 className="fw-bold mb-3 border-bottom pb-2">Review Answers</h4>
            {answersHistory.map((item, idx) => (
              <div key={idx} className="mb-4 p-3 rounded bg-light bg-opacity-10 border border-secondary-subtle">
                <div className="fw-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {idx + 1}. {item.questionText}
                </div>
                <div className="d-flex flex-column gap-1" style={{ fontSize: '0.95rem' }}>
                  <div className="d-flex align-items-center gap-2">
                    <span className="text-secondary">Your Answer:</span>
                    <span className={item.isCorrect ? 'text-success fw-semibold' : 'text-danger fw-semibold'}>
                      {item.selected}
                    </span>
                    {item.isCorrect ? <FaCheck className="text-success" /> : <FaTimes className="text-danger" />}
                  </div>
                  {!item.isCorrect && (
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-secondary">Correct Answer:</span>
                      <span className="text-success fw-semibold">{item.correct}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center gap-3">
            <Button
              className="btn-custom py-2 px-4 d-inline-flex align-items-center gap-2"
              onClick={handleRestart}
            >
              <FaRedo size={14} /> Restart Quiz
            </Button>
            
            <Link to="/create-quiz">
              <Button className="btn-secondary-custom py-2 px-4 d-inline-flex align-items-center gap-2">
                <FaPlus size={14} /> Create More Questions
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Container>
  );
};

export default Quiz;
