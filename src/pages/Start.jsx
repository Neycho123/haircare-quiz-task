import { useNavigate } from 'react-router-dom';
import './Start.css';

export default function Start() {
  const navigate = useNavigate();

  return (
    <div className="start-container">
      <img src="/images/left.jpg.png" alt="Hair Left" className="side-image left-image" />
      
      <div className="text-content">
        <h1 className="start-title">Discover Your Hair Care Routine</h1>
        <p className="start-subtitle">
          Answer a few quick questions and get personalized product recommendations for your hair.
        </p>
        <button className="start-button" onClick={() => navigate('/question/1')}>
          Start Quiz
        </button>
      </div>
      
      <img src="/images/right.png.png" alt="Hair Right" className="side-image right-image" />
    </div>
  );
}
