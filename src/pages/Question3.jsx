import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './Question.css';
import { FaTint, FaLeaf, FaWind, FaUndo, FaVolumeUp, FaMagic } from 'react-icons/fa';

export default function Question3() {
  const navigate = useNavigate();

  const handleAnswer = (answer) => {
    localStorage.setItem('q3', answer);
    navigate('/question/4');
  };

  return (
    <div className="question-container">
      <ProgressBar step={3} />
      <h2 className="question-title">What benefit do you look for in your hair products?</h2>

      <button className="answer-button" onClick={() => handleAnswer('Anti-breakage')}>
  <FaUndo style={{ marginRight: '10px' }} />
  Anti-breakage
</button>

<button className="answer-button" onClick={() => handleAnswer('Hydration')}>
  <FaTint style={{ marginRight: '10px' }} />
  Hydration
</button>

<button className="answer-button" onClick={() => handleAnswer('Soothing dry scalp')}>
  <FaLeaf style={{ marginRight: '10px' }} />
  Soothing dry scalp
</button>

<button className="answer-button" onClick={() => handleAnswer('Repairs damage')}>
  <FaUndo style={{ marginRight: '10px' }} />
  Repairs the appearance of damaged hair
</button>

<button className="answer-button" onClick={() => handleAnswer('Volume')}>
  <FaVolumeUp style={{ marginRight: '10px' }} />
  Volume
</button>

<button className="answer-button" onClick={() => handleAnswer('Curl enhancing')}>
  <FaMagic style={{ marginRight: '10px' }} />
  Curl and coil enhancing
</button>

      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
    </div>
  );
}
