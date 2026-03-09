import { useEffect, useState } from "react";

export default function Timer({ duration = 60, onFinish }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const savedEndTime = localStorage.getItem("examEndTime");

    let endTime;

    if (savedEndTime) {
      endTime = parseInt(savedEndTime);
    } else {
      endTime = Date.now() + duration * 1000;
      localStorage.setItem("examEndTime", endTime);
    }

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining === 0) {
        localStorage.removeItem("examEndTime");
        if (onFinish) onFinish();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [duration, onFinish]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formatted = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

  const progress = duration > 0 ? (timeLeft / duration) * 100 : 0;

  let barColor = "bg-green-500";
  if (progress < 50) barColor = "bg-yellow-500";
  if (progress < 20) barColor = "bg-red-500";

  return (
    <div className="w-full max-w-xs mx-auto bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md">

      <div className="text-center mb-3">
        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Time Remaining
        </p>

        <p
          className={`mt-2 text-2xl font-semibold ${
            progress < 20
              ? "text-red-500 animate-pulse"
              : "text-gray-900 dark:text-white"
          }`}
        >
          ⏳ {formatted}
        </p>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className={`${barColor} h-2 transition-all duration-1000 ease-linear rounded-full`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-[11px] text-center mt-3 text-gray-500 dark:text-gray-400">
        Auto-submit when time expires
      </p>

    </div>
  );
}