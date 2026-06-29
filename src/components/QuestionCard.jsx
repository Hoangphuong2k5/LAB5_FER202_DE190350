import React from 'react';
import { Card } from 'react-bootstrap';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const QuestionCard = ({
  question,
  selectedAnswer,
  onSelectAnswer,
  isSubmitted,
}) => {
  return (
    <Card className="border-0 shadow-sm bg-transparent">
      <Card.Body className="p-0">
        <h3 className="question-text mb-4">
          {question.id}. {question.text}
        </h3>
        
        <div className="options-container">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === question.correctAnswer;
            
            let btnClass = 'option-btn';
            let icon = null;

            if (isSubmitted) {
              if (isCorrect) {
                btnClass += ' correct';
                icon = <FaCheckCircle className="text-success" size={20} />;
              } else if (isSelected) {
                btnClass += ' incorrect';
                icon = <FaTimesCircle className="text-danger" size={20} />;
              }
            } else if (isSelected) {
              btnClass += ' selected';
            }

            return (
              <button
                key={index}
                className={btnClass}
                onClick={() => !isSubmitted && onSelectAnswer(option)}
                disabled={isSubmitted}
              >
                <span>{option}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </Card.Body>
    </Card>
  );
};

export default QuestionCard;
