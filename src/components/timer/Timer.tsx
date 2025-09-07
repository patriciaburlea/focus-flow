import { useState, useEffect, useRef } from "react";
import styles from "./Timer.module.css";
import { ActiveWindow } from "../../types/ActiveWindow";

export default function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [activeApp, setActiveApp] = useState<ActiveWindow | null>(null);

  useEffect(() => {
    if (!isRunning) return; // Only run when timer is running

    const interval = setInterval(async () => {
      const activeApp = await window.electronAPI.getActiveApp();
      // window.electronAPI.logWindowActivity(activeApp);
      setActiveApp(activeApp);
    }, 5000);

    return () => clearInterval(interval); // Cleanup when timer stops
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className={styles.timerContainer}>
      <div className={styles.timerContent}>
        Active app: {activeApp?.owner?.name || "Unknown"}
        <br />
        Url: {activeApp?.url || "Unknown"}
        <div className={styles.timerDisplay}>
          <h1 className={styles.timerTitle}>Timer</h1>
          <div className={styles.timerTime}>{formatTime(time)}</div>
        </div>
        <div className={styles.timerControls}>
          <button onClick={toggleTimer} className={styles.playPauseButton}>
            {isRunning ? (
              <div className={styles.pauseIcon}>
                <div className={styles.pauseBar}></div>
                <div className={styles.pauseBar}></div>
              </div>
            ) : (
              <div className={styles.playIcon}></div>
            )}
          </button>

          <button onClick={resetTimer} className={styles.resetButton}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
