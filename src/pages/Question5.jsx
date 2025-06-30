import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';
import { FaMoon, FaCoffee, FaSun, FaFire, FaSnowflake } from 'react-icons/fa';

export default function Question5() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q5', answer);
    navigate('/results');
  };

  return (
    <div className="question-container">
      <ProgressBar step={5} />
      <h2 className="question-title">What is your natural hair color(s) today?</h2>

      <button className="answer-button" onClick={() => handleAnswer('Black')}>
        <FaMoon style={{ marginRight: '10px' }} />
        Black
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Brown')}>
        <FaCoffee style={{ marginRight: '10px' }} />
        Brown
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Blonde')}>
        <FaSun style={{ marginRight: '10px' }} />
        Blonde
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Red/Orange')}>
        <FaFire style={{ marginRight: '10px' }} />
        Red / Orange
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Silver/Grey')}>
        <FaSnowflake style={{ marginRight: '10px' }} />
        Silver / Grey
      </button>

      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
