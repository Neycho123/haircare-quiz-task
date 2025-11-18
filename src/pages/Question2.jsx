import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';

export default function Question2() {
  const navigate = useNavigate();

  const selectAnswer = (value) => {
    localStorage.setItem("q2", value);
    navigate('/question/3');
  };

  return (
    <div className="question-wrapper">
      <ProgressBar step={2} />

      <h2 className="question-title">How often do you wash<br />your hair?</h2>

      <div className="answers-row">
        <button className="answer-btn" onClick={() => selectAnswer('Daily')}>a. Daily</button>
        <button className="answer-btn" onClick={() => selectAnswer('Every other day')}>b. Every other day</button>
        <button className="answer-btn" onClick={() => selectAnswer('Twice a week')}>c. Twice a week</button>
        <button className="answer-btn" onClick={() => selectAnswer('Once a week')}>d. Once a week</button>
        <button className="answer-btn" onClick={() => selectAnswer('Every two weeks')}>e. Every two weeks</button>
      </div>

      <div className="nav-row">
        <button className="back-link" onClick={() => navigate(-1)}>Back</button>
        <button className="next-btn" onClick={() => navigate('/question/3')}>
          Next question →
        </button>
      </div>
    </div>
  );
}
