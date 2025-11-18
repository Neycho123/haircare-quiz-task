import { useNavigate } from 'react-router-dom';
import './Start.css';

export default function Start() {
  const navigate = useNavigate();

  return (
    <div className="start-wrapper">
      <div className="start-box">
        <h1 className="start-title">Build a self care routine<br />suitable for you</h1>

        <p className="start-subtitle">
          Take our test to get a personalized self-care routine based on your needs.
        </p>

        <button className="start-btn" onClick={() => navigate('/question/1')}>
          Start the quiz
        </button>
      </div>
    </div>
  );
}
