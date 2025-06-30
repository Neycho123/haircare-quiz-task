import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css'; // използваме същите стилове за сега
import {  FaSun, FaCalendarDay, FaCalendarAlt, FaClock, FaRegCalendarMinus } from 'react-icons/fa';

export default function Question2() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q2', answer); // Записваме отговора
    navigate('/question/3'); // Отиваме към следващия въпрос
  };

  return (
    <div className="question-container">
      <ProgressBar step={2} />
      <h2 className="question-title">How often do you wash your hair?</h2>

      <button className="answer-button" onClick={() => handleAnswer('Daily')}>
      <FaSun style={{ marginRight: '10px' }} />Daily
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Every other day')}>
      <FaCalendarDay style={{ marginRight: '10px' }} />Every other day
      </button>

        <button className="answer-button" onClick={() => handleAnswer('Twice a week')}>
        <FaCalendarAlt style={{ marginRight: '10px' }} />Twice a week
        </button>

        <button className="answer-button" onClick={() => handleAnswer('Once a week')}>
        <FaClock style={{ marginRight: '10px' }} />Once a week
        </button>

        <button className="answer-button" onClick={() => handleAnswer('Once every two weeks')}>
        <FaRegCalendarMinus style={{ marginRight: '10px' }} />Once every two weeks
        </button>

        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
