import type { Exercise } from "@/data/workoutData";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

const ExerciseCard = ({ exercise, index }: ExerciseCardProps) => {
  const isVideo = exercise.videoUrl.endsWith(".mp4");

  return (
    <div className="gym-card group">
      <div className="exercise-gif-container relative overflow-hidden">
        {isVideo ? (
          <video
            src={exercise.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={exercise.videoUrl}
            alt={`${exercise.name} demonstration`}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
        {/* Number badge */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
          <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-bold shadow-lg shadow-primary/30">
            {index + 1}
          </span>
        </div>
      </div>
      <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2.5">
        <h4 className="font-heading text-xs sm:text-base font-semibold text-foreground tracking-wide leading-tight line-clamp-1">
          {exercise.name}
        </h4>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-primary/10 text-primary text-[9px] sm:text-xs font-semibold tracking-wide border border-primary/10">
            {exercise.sets} Sets
          </span>
          <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-accent/10 text-accent text-[9px] sm:text-xs font-semibold tracking-wide border border-accent/10">
            {exercise.reps} Reps
          </span>
        </div>
        <p className="text-muted-foreground text-[10px] sm:text-xs leading-relaxed line-clamp-2">
          {exercise.instructions}
        </p>
      </div>
    </div>
  );
};

export default ExerciseCard;
