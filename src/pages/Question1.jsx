import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';

export default function Question1() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q1', answer);
    navigate('/question/2')
  };

  return (
    <div className="question-wrapper">
      <ProgressBar step={1} />

      <h2 className="question-title">What's your hair type <br />or texture?</h2>

      <div className="answers-row">
        <button className="answer-btn" onClick={() => handleAnswer('Straight')}>a. Straight</button>
        <button className="answer-btn" onClick={() => handleAnswer('Curly')}>b. Curly</button>
        <button className="answer-btn" onClick={() => handleAnswer('Wavy')}>c. Wavy</button>
        <button className="answer-btn" onClick={() => handleAnswer('Fine')}>d. Fine</button>
      </div>

      <div className="nav-row">
        <button className="back-link" onClick={() => navigate(-1)}>Back</button>
        <button className="next-btn" onClick={() => navigate('/question/2')}>Next question →</button>
      </div>
    </div>
  );
}
