import { useState, useEffect, useCallback, useRef } from "react";
import { X, Play, Pause, RotateCcw } from "lucide-react";

interface TimerPopupProps {
  exerciseName: string;
  durationSeconds: number;
  onClose: () => void;
}

const TimerPopup = ({ exerciseName, durationSeconds, onClose }: TimerPopupProps) => {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const progress = timeLeft / durationSeconds;

  // Play a beep sound when timer finishes
  const playBeep = useCallback(() => {
    try {
      const ctx = new AudioContext();
      audioRef.current = ctx;
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.frequency.value = 880;
      oscillator.type = "sine";
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.8);
    } catch {
      // Audio not supported, silently fail
    }
  }, []);

  // Countdown logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsFinished(true);
            playBeep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, playBeep]);

  // Cleanup audio context on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.close();
      }
    };
  }, []);

  // Block body scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Keyboard: Escape to close, Space to toggle
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        if (!isFinished) setIsRunning((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, isFinished]);

  const handleReset = () => {
    setTimeLeft(durationSeconds);
    setIsRunning(false);
    setIsFinished(false);
  };

  const handleToggle = () => {
    if (isFinished) {
      handleReset();
      return;
    }
    setIsRunning((prev) => !prev);
  };

  // Format time as MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const displayTime = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  // SVG circle properties
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="timer-popup-overlay" onClick={onClose}>
      <div
        className="timer-popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="timer-close-btn"
          aria-label="Close timer"
        >
          <X className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        {/* Exercise name */}
        <h2 className="timer-exercise-name">{exerciseName}</h2>

        {/* Circular timer */}
        <div className="timer-ring-wrapper">
          <svg
            className="timer-ring-svg"
            viewBox="0 0 320 320"
          >
            {/* Background track */}
            <circle
              cx="160"
              cy="160"
              r={radius}
              fill="none"
              stroke="hsl(0 0% 15%)"
              strokeWidth="8"
            />
            {/* Progress ring */}
            <circle
              cx="160"
              cy="160"
              r={radius}
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 160 160)"
              className="timer-ring-progress"
            />
            {/* Gradient definition */}
            <defs>
              <linearGradient
                id="timerGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="hsl(12 90% 55%)" />
                <stop offset="100%" stopColor="hsl(30 100% 55%)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center display */}
          <div className="timer-center-display">
            <span
              className={`timer-digits ${
                isFinished
                  ? "timer-digits-finished"
                  : timeLeft <= 5 && timeLeft > 0
                  ? "timer-digits-warning"
                  : ""
              }`}
            >
              {displayTime}
            </span>
            <span className="timer-label">
              {isFinished ? "DONE!" : isRunning ? "RUNNING" : "PAUSED"}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="timer-controls">
          <button onClick={handleReset} className="timer-btn-secondary" aria-label="Reset">
            <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={handleToggle}
            className={`timer-btn-primary ${isFinished ? "timer-btn-finished" : ""}`}
            aria-label={isRunning ? "Pause" : "Start"}
          >
            {isFinished ? (
              <RotateCcw className="w-7 h-7 sm:w-8 sm:h-8" />
            ) : isRunning ? (
              <Pause className="w-7 h-7 sm:w-8 sm:h-8" />
            ) : (
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" />
            )}
          </button>
          <button onClick={onClose} className="timer-btn-secondary" aria-label="Close">
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Keyboard hint */}
        <p className="timer-hint">
          Press <kbd>Space</kbd> to {isRunning ? "pause" : "start"} · <kbd>Esc</kbd> to close
        </p>
      </div>
    </div>
  );
};

export default TimerPopup;

/**
 * Parses a reps string and returns seconds, or null if it's not a timed exercise.
 * Supported formats: "2 min", "1 min", "45 sec", "30 sec each", "40 sec", "10 min"
 */
export function parseRepsToSeconds(reps: string): number | null {
  const lower = reps.toLowerCase().trim();

  // Match patterns like "2 min", "10 min"
  const minMatch = lower.match(/^(\d+)\s*min/);
  if (minMatch) return parseInt(minMatch[1], 10) * 60;

  // Match patterns like "45 sec", "30 sec each", "40 sec"
  const secMatch = lower.match(/^(\d+)\s*sec/);
  if (secMatch) return parseInt(secMatch[1], 10);

  return null;
}
