import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function ProgressBar({ step }) {
  const percentage = (step / 5) * 100;

  return (
    <div style={{ width: 80, margin: '0 auto 20px' }}>
      <CircularProgressbar value={percentage} text={`${step}/5`} />
    </div>
  );
}
