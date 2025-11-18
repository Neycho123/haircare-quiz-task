import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';

export default function Question4() {
  const navigate = useNavigate();

  const selectAnswer = (value) => {
    localStorage.setItem("q4", value);
    navigate('/question/5');
  };

  return (
    <div className="question-wrapper">
      <ProgressBar step={4} />

      <h2 className="question-title">
        Is there anything troubling<br />you about your hair?
      </h2>

      {/* ROW 1 */}
      <div className="answers-row">
        <button className="answer-btn" onClick={() => selectAnswer("Breakage")}>
          a. Breakage
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Frizz")}>
          b. Frizz
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Scalp dryness")}>
          c. Scalp dryness
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Damage")}>
          d. Damage
        </button>
        <button className="answer-btn" onClick={() => selectAnswer("Tangling")}>
          e. Tangling
        </button>
      </div>

      <div className="nav-row">
        <button className="back-link" onClick={() => navigate(-1)}>Back</button>
        <button className="next-btn" onClick={() => navigate('/question/5')}>Next question →</button>
      </div>
    </div>
  );
}
