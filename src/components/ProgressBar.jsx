import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function ProgressBar({ step }) {
  const percentage = (step / 5) * 100;

  return (
    <div className="progress-container">
      <CircularProgressbar
        value={percentage}
        text={`${step}/5`}
        styles={buildStyles({
          textSize: "22px",
          textColor: "#1C2635",
          trailColor: "rgba(216, 233, 243, 0.5)",  // много светъл фон
          pathColor: "#8ACFFA",                    // небесно син – като оригинал
          strokeLinecap: "round",
          pathTransitionDuration: 0.5,
        })}
      />
    </div>
  );
}
