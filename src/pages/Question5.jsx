import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';

export default function Question5() {
  const navigate = useNavigate();

  const selectAnswer = (value) => {
    localStorage.setItem("q5", value);
    navigate('/results');
  };

  return (
    <div className="question-wrapper">
      <ProgressBar step={5} />

      <h2 className="question-title">
        What is your natural hair<br />color(s) today?
      </h2>

      {/* Only 1 row because all answers fit */}
      <div className="answers-row">
        <button className="answer-btn" onClick={() => selectAnswer("Black")}>
          a. Black
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Brown")}>
          b. Brown
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Blonde")}>
          c. Blonde
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Red/Orange")}>
          d. Red/Orange
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Silver/Grey")}>
          e. Silver/Grey
        </button>
      </div>

      <div className="nav-row">
        <button className="back-link" onClick={() => navigate(-1)}>Back</button>
        <button
          className="next-btn"
          onClick={() => navigate('/results')}
        >
          Discover your results →
        </button>
      </div>
    </div>
  );
}
