import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [targetTime, setTargetTime] = useState(10);
  const [soundPlayed, setSoundPlayed] = useState(false);

  const intervalRef = useRef(null);
  const audioRef = useRef(new Audio("https://www.soundjay.com/button/beep-07.wav"));

  // Start timer
  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  // Stop timer
  const stopTimer = () => {
    setIsRunning(false);
  };

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
    setSoundPlayed(false);
  };

  // Timer effect
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Sound trigger effect
  useEffect(() => {
    if (seconds === targetTime && !soundPlayed) {
      try {
        audioRef.current.play();
      } catch (err) {
        console.log("Sound couldn't play automatically:", err);
      }
      setSoundPlayed(true);
    }
  }, [seconds, targetTime, soundPlayed]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f4f4",
        padding: "20px",
      }}
    >
      <h1>React Stopwatch with Sound</h1>

      <h2>{seconds} seconds</h2>

      <div style={{ margin: "10px" }}>
        <button onClick={startTimer} disabled={isRunning} style={{ marginRight: "10px" }}>
          Start
        </button>
        <button onClick={stopTimer} disabled={!isRunning} style={{ marginRight: "10px" }}>
          Stop
        </button>
        <button onClick={resetTimer}>Reset</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          Set Target Time (seconds):{" "}
          <input
            type="number"
            value={targetTime}
            onChange={(e) => {
              setTargetTime(Number(e.target.value));
              setSoundPlayed(false);
            }}
            style={{ padding: "5px", width: "80px" }}
          />
        </label>
      </div>
    </div>
  );
}
