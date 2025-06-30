import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';
import { FaCut, FaCloud, FaLeaf, FaBandAid, FaSitemap } from 'react-icons/fa';

export default function Question4() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q4', answer);
    navigate('/question/5');
  };

  return (
    <div className="question-container">
      <ProgressBar step={4} />
      <h2 className="question-title">Is there anything troubling you about your hair?</h2>

      <button className="answer-button" onClick={() => handleAnswer('Breakage')}>
        <FaCut style={{ marginRight: '10px' }} />
        Breakage
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Frizz')}>
        <FaCloud style={{ marginRight: '10px' }} />
        Frizz
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Scalp dryness')}>
        <FaLeaf style={{ marginRight: '10px' }} />
        Scalp dryness
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Damage')}>
        <FaBandAid style={{ marginRight: '10px' }} />
        Damage
      </button>

      <button className="answer-button" onClick={() => handleAnswer('Tangling')}>
        <FaSitemap style={{ marginRight: '10px' }} />
        Tangling
      </button>

      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
