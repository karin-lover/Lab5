import { Form } from "react-bootstrap";

function QuestionCard({ question, selectedAnswer, onAnswer }) {
  return (
    <section className="question-card">
      <h2>{question.question}</h2>
      <div className="option-list">
        {question.options.map((option) => (
          <Form.Check
            key={option}
            type="radio"
            id={`question-${question.id}-${option}`}
            name={`question-${question.id}`}
            label={option}
            checked={selectedAnswer === option}
            onChange={() => onAnswer(question.id, option)}
          />
        ))}
      </div>
    </section>
  );
}

export default QuestionCard;
