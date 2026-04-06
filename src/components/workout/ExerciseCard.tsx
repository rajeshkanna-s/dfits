import { useState } from "react";
import { Timer } from "lucide-react";
import type { Exercise } from "@/data/workoutData";
import TimerPopup, { parseRepsToSeconds } from "./TimerPopup";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

const ExerciseCard = ({ exercise, index }: ExerciseCardProps) => {
  const isVideo = exercise.videoUrl.endsWith(".mp4");
  const parsedSeconds = parseRepsToSeconds(exercise.reps);
  const timerSeconds = parsedSeconds ?? 300; // default 5 min for rep-based exercises
  const isTimed = parsedSeconds !== null;
  const [showTimer, setShowTimer] = useState(false);

  return (
    <>
      <div
        className="gym-card gradient-border group"
        style={{ animation: `fadeInUp 0.5s ease both`, animationDelay: `${index * 0.08}s` }}
      >
        <div className="exercise-gif-container relative overflow-hidden">
          {isVideo ? (
            <video
              src={exercise.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <img
              src={exercise.videoUrl}
              alt={`${exercise.name} demonstration`}
              loading="lazy"
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
            />
          )}
          {/* Gradient overlay at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/50 to-transparent" />
          {/* Number badge */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs sm:text-sm font-bold shadow-lg"
              style={{
                background: 'linear-gradient(135deg, hsl(12 90% 55%), hsl(30 100% 55%))',
                color: 'white',
                boxShadow: '0 4px 15px hsl(12 90% 55% / 0.3)',
              }}
            >
              {index + 1}
            </span>
          </div>
        </div>
        <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2.5">
          <h4 className="font-heading text-xs sm:text-base font-semibold text-foreground tracking-wide leading-tight line-clamp-1">
            {exercise.name}
          </h4>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-xs font-semibold tracking-wide"
              style={{
                background: 'hsl(12 90% 55% / 0.1)',
                color: 'hsl(12 90% 55%)',
                border: '1px solid hsl(12 90% 55% / 0.15)',
              }}
            >
              {exercise.sets} Sets
            </span>
            <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-xs font-semibold tracking-wide"
              style={{
                background: 'hsl(30 100% 55% / 0.1)',
                color: 'hsl(30 100% 55%)',
                border: '1px solid hsl(30 100% 55% / 0.15)',
              }}
            >
              {exercise.reps} Reps
            </span>

            {/* Timer button — available for all exercises */}
            <button
              onClick={() => setShowTimer(true)}
              className="timer-trigger-btn"
              aria-label={`Start timer for ${exercise.name}`}
              title="Start Timer"
            >
              <Timer className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{isTimed ? exercise.reps : '5 min'}</span>
            </button>
          </div>
          <p className="text-muted-foreground text-[10px] sm:text-xs leading-relaxed line-clamp-2">
            {exercise.instructions}
          </p>
        </div>
      </div>

      {/* Fullscreen timer overlay */}
      {showTimer && (
        <TimerPopup
          exerciseName={exercise.name}
          durationSeconds={timerSeconds}
          onClose={() => setShowTimer(false)}
        />
      )}
    </>
  );
};

export default ExerciseCard;
