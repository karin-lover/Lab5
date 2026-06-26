import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Container } from "react-bootstrap";
import QuestionCard from "../components/QuestionCard.jsx";
import { quizQuestions } from "../data/quiz.js";

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      quizQuestions.reduce(
        (total, question) => total + (answers[question.id] === question.answer ? 1 : 0),
        0
      ),
    [answers]
  );

  const handleAnswer = (questionId, answer) => {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: answer
    }));
    setSubmitted(false);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <Container className="page-section quiz-page">
      <div className="section-heading">
        <h1>React Router Quiz</h1>
        <p>Choose one answer for each question, then submit your quiz.</p>
      </div>

      <div className="quiz-list">
        {quizQuestions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            selectedAnswer={answers[question.id]}
            onAnswer={handleAnswer}
          />
        ))}
      </div>

      {submitted && (
        <Alert variant="success" className="mt-4">
          Your score: {score}/{quizQuestions.length}
        </Alert>
      )}

      <div className="quiz-actions">
        <Button onClick={() => setSubmitted(true)}>Submit Quiz</Button>
        <Button variant="outline-secondary" onClick={resetQuiz}>
          Reset
        </Button>
        <Button as={Link} to="/" variant="outline-dark">
          Back Home
        </Button>
      </div>
    </Container>
  );
}

export default Quiz;
