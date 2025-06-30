import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar'; 
import './Question.css';
import { FaRegSmile, FaRegLaughBeam, FaRegGrinAlt, FaFeatherAlt } from 'react-icons/fa';

export default function Question1() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q1', answer);
    navigate('/question/2');
  };

  return (
    <div className="question-container">
    <ProgressBar step={1} />
    <h2 className="question-title">What's your hair type or texture?</h2>
    <button className="answer-button" onClick={() => handleAnswer('Straight')}>
  <FaRegSmile style={{ marginRight: '10px' }} />
  Straight
</button>

<button className="answer-button" onClick={() => handleAnswer('Curly')}>
  <FaRegLaughBeam style={{ marginRight: '10px' }} />
  Curly
</button>

<button className="answer-button" onClick={() => handleAnswer('Wavy')}>
  <FaRegGrinAlt style={{ marginRight: '10px' }} />
  Wavy
</button>

<button className="answer-button" onClick={() => handleAnswer('Fine')}>
  <FaFeatherAlt style={{ marginRight: '10px' }} />
  Fine
</button>

    <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
  </div>
  );
}
