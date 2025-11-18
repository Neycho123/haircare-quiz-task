import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';

export default function Question3() {
  const navigate = useNavigate();

  const selectAnswer = (value) => {
    localStorage.setItem("q3", value);
    navigate('/question/4');
  };

  return (
    <div className="question-wrapper">
      <ProgressBar step={3} />

      <h2 className="question-title">
        What benefit do you look<br />for in your hair products?
      </h2>

      {/* ROW 1 */}
      <div className="answers-row">
        <button className="answer-btn" onClick={() => selectAnswer("Anti-breakage")}>
          a. Anti-breakage
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Hydration")}>
          b. Hydration
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Soothing dry scalp")}>
          c. Soothing dry scalp
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Repair damage")}>
          d. Repairs appearance of damaged hair
        </button>
      </div>

      {/* ROW 2 */}
      <div className="answers-row">
        <button className="answer-btn" onClick={() => selectAnswer("Volume")}>
          e. Volume
        </button>

        <button className="answer-btn" onClick={() => selectAnswer("Curl enhancing")}>
          f. Curl and coil enhancing
        </button>
      </div>

      <div className="nav-row">
        <button className="back-link" onClick={() => navigate(-1)}>Back</button>
        <button className="next-btn" onClick={() => navigate('/question/4')}>Next question →</button>
      </div>
    </div>
  );
}
