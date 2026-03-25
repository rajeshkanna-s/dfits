
export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  videoUrl: string;
  instructions: string;
}

export interface WorkoutSection {
  title: string;
  duration: string;
  exercises: Exercise[];
}

export interface DayPlan {
  day: string;
  label: string;
  focus: string;
  colorClass: string;
  sections: WorkoutSection[];
}

// ─── WARMUP (same daily) ───
export const warmup: Exercise[] = [
  {
    name: "Jumping Jacks",
    sets: "1",
    reps: "2 min",
    videoUrl: "/exercises/Jumping_Jacks_exercise_202603241955.mp4",
    instructions: "Stand upright, jump while spreading legs and raising arms overhead, then return to start.",
  },
  {
    name: "High Knees",
    sets: "1",
    reps: "1 min",
    videoUrl: "/exercises/High_Knees_driving_202603241829.mp4",
    instructions: "Run in place, driving knees as high as possible while pumping arms.",
  },
  {
    name: "Arm Circles",
    sets: "1",
    reps: "1 min",
    videoUrl: "/exercises/Arm_circles_increasing_202603241955.mp4",
    instructions: "Extend arms to the sides and make circular motions, gradually increasing the size.",
  },
  {
    name: "Push-ups (Slow)",
    sets: "2",
    reps: "10",
    videoUrl: "/exercises/Push-ups_slow_2_202603241831.mp4",
    instructions: "Assume a plank position, lower your chest slowly to the ground, then push back up.",
  },
  {
    name: "Bodyweight Squats",
    sets: "2",
    reps: "15",
    videoUrl: "/exercises/Bodyweight_Squats_2_202603241831.mp4",
    instructions: "Stand with feet shoulder-width, lower your hips back and down, then stand back up.",
  },
  {
    name: "Plank Hold",
    sets: "1",
    reps: "1 min",
    videoUrl: "/exercises/Forearm_plank_body_202603241829.mp4",
    instructions: "Hold a forearm plank position, keeping your body in a straight line from head to heels.",
  },
];

// ─── CARDIO OPTIONS ───
export const cardioOptionA: Exercise[] = [
  {
    name: "Jump Rope / Skipping",
    sets: "1",
    reps: "10 min",
    videoUrl: "/exercises/Jump_rope_skipping_202603241955.mp4",
    instructions: "Jump over the rope with each rotation, keeping a steady rhythm and landing softly.",
  },
  {
    name: "High Knees (Intense)",
    sets: "1",
    reps: "5 min",
    videoUrl: "/exercises/High_Knees_Intense_202603241955.mp4",
    instructions: "Drive knees as high as possible at maximum speed. Keep core tight throughout.",
  },
  {
    name: "Burpees",
    sets: "1",
    reps: "5 min",
    videoUrl: "/exercises/Burpees_202603241955.mp4",
    instructions: "Drop to a push-up, jump feet to hands, then explode upward with arms overhead.",
  },
];

export const cardioOptionB: Exercise[] = [
  {
    name: "Fast Walking / Jogging",
    sets: "1",
    reps: "10 min",
    videoUrl: "/exercises/Fast_Walking_Jogging_202603241955.mp4",
    instructions: "Maintain a brisk pace, keeping your heart rate elevated throughout.",
  },
  {
    name: "Stair Climbing",
    sets: "1",
    reps: "10 min",
    videoUrl: "/exercises/Stair_climbing_steady_202603241955.mp4",
    instructions: "Walk or jog up stairs at a steady pace. Use handrails for balance if needed.",
  },
];

// ─── WEEKLY PLAN ───
export const weeklyPlan: DayPlan[] = [
  {
    day: "Monday",
    label: "MON",
    focus: "Abs + Chest",
    colorClass: "day-monday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Leg Raises (Bench)", sets: "4", reps: "15", videoUrl: "/exercises/Leg_Raises_Bench_202603241828.mp4", instructions: "Lie on a bench, raise legs until perpendicular to the floor, then lower slowly." },
          { name: "Crunches", sets: "4", reps: "20", videoUrl: "/exercises/Crunches_4_Sets_202603241829.mp4", instructions: "Lie on your back, curl your shoulders toward your pelvis, squeezing abs at the top." },
          { name: "Plank Hold", sets: "3", reps: "45 sec", videoUrl: "/exercises/Forearm_plank_abs_202603241831.mp4", instructions: "Hold a forearm plank, body straight, core braced." },
          { name: "Russian Twist (Plate)", sets: "3", reps: "20", videoUrl: "/exercises/Russian_Twist_Plate_202603241828.mp4", instructions: "Sit with torso at 45°, rotate a plate side to side, touching the floor each side." },
        ],
      },
      {
        title: "Chest",
        duration: "40 min",
        exercises: [
          { name: "Barbell Bench Press", sets: "4", reps: "8–10", videoUrl: "/exercises/Barbell_bench_press_202603241831.mp4", instructions: "Lie on bench, grip barbell wide, lower to chest, press up explosively." },
          { name: "Incline Dumbbell Press", sets: "4", reps: "10", videoUrl: "/exercises/Incline_Dumbbell_Press_202603241831.mp4", instructions: "Set bench to 30–45°, press dumbbells from chest level to full extension." },
          { name: "Dumbbell Fly", sets: "3", reps: "12", videoUrl: "/exercises/Dumbbell_fly_exercise_202603241830.mp4", instructions: "Lie flat, open arms wide with slight bend in elbows, then squeeze back together." },
          { name: "Push-ups (Max)", sets: "3", reps: "Max", videoUrl: "/exercises/Push-ups_Max_Reps_202603241828.mp4", instructions: "Perform push-ups to failure with proper form each set." },
        ],
      },
    ],
  },
  {
    day: "Tuesday",
    label: "TUE",
    focus: "Abs + Shoulders",
    colorClass: "day-tuesday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Hanging Knee Raise", sets: "4", reps: "12", videoUrl: "/exercises/Hanging_Knee_Raise_202603241831.mp4", instructions: "Hang from a bar, raise knees to chest, lower with control." },
          { name: "Bicycle Crunch", sets: "3", reps: "20", videoUrl: "/exercises/Bicycle_Crunch_3_202603241828.mp4", instructions: "Lie on back, alternate bringing elbow to opposite knee in a pedaling motion." },
          { name: "Side Plank", sets: "3", reps: "30 sec each", videoUrl: "/exercises/Side_Plank_3_202603241828.mp4", instructions: "Lie on one side, prop up on forearm, hold hips off ground. Switch sides." },
        ],
      },
      {
        title: "Shoulders",
        duration: "40 min",
        exercises: [
          { name: "Dumbbell Shoulder Press", sets: "4", reps: "10", videoUrl: "/exercises/Dumbbell_Shoulder_Press_202603241830.mp4", instructions: "Press dumbbells overhead from shoulder height to full lockout." },
          { name: "Lateral Raises", sets: "4", reps: "12", videoUrl: "/exercises/Lateral_Raises_dumbbells_202603241829.mp4", instructions: "Stand with dumbbells at sides, raise arms out to shoulder level, lower slowly." },
          { name: "Front Raises", sets: "3", reps: "12", videoUrl: "/exercises/Front_Raises_3_202603241829.mp4", instructions: "Raise dumbbells in front of you to shoulder height, palms facing down." },
          { name: "Resistance Band Face Pull", sets: "3", reps: "15", videoUrl: "/exercises/Resistance_band_face_202603241830.mp4", instructions: "Pull band towards face, flaring elbows high, squeezing rear delts." },
        ],
      },
    ],
  },
  {
    day: "Wednesday",
    label: "WED",
    focus: "Abs + Chest (Variation)",
    colorClass: "day-wednesday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Reverse Crunch", sets: "4", reps: "15", videoUrl: "/exercises/Reverse_Crunch_lifting_202603241828.mp4", instructions: "Lie on back, bring knees toward chest lifting hips off the floor." },
          { name: "Mountain Climbers", sets: "3", reps: "40 sec", videoUrl: "/exercises/Mountain_climbers_40_202603241831.mp4", instructions: "In plank position, alternate driving knees toward chest at speed." },
          { name: "Plank Hold", sets: "3", reps: "1 min", videoUrl: "/exercises/Plank_hold_maximum_202603241831.mp4", instructions: "Hold forearm plank with abs fully engaged, body straight." },
        ],
      },
      {
        title: "Chest",
        duration: "40 min",
        exercises: [
          { name: "Close Grip Bench Press", sets: "4", reps: "8", videoUrl: "/exercises/Close_Grip_Bench_202603241828.mp4", instructions: "Grip barbell narrower than shoulder width, lower to chest, press up." },
          { name: "Decline Push-ups", sets: "4", reps: "Max", videoUrl: "/exercises/Decline_Push-ups_Max_202603241828.mp4", instructions: "Place feet on elevated surface, perform push-ups emphasizing upper chest." },
          { name: "Dumbbell Press", sets: "3", reps: "12", videoUrl: "/exercises/Dumbbell_press_flat_202603241831.mp4", instructions: "Press dumbbells from chest level to full extension on flat bench." },
          { name: "Resistance Band Chest Press", sets: "3", reps: "15", videoUrl: "/exercises/Resistance_Band_Chest_202603241830.mp4", instructions: "Anchor band behind you, press forward at chest height, squeeze pecs." },
        ],
      },
    ],
  },
  {
    day: "Thursday",
    label: "THU",
    focus: "Abs + Shoulders (Variation)",
    colorClass: "day-thursday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Toe Touch Crunch", sets: "4", reps: "20", videoUrl: "/exercises/Toe_Touch_Crunch_202603241828.mp4", instructions: "Lie flat, extend legs straight up, reach hands toward toes." },
          { name: "Flutter Kicks", sets: "3", reps: "40 sec", videoUrl: "/exercises/Flutter_kicks_alternate_202603241828.mp4", instructions: "Lie on back, alternate kicking legs up and down just above the floor." },
          { name: "Side Bend (Dumbbell)", sets: "3", reps: "15", videoUrl: "/exercises/Dumbbell_side_bend_202603241828.mp4", instructions: "Stand holding a dumbbell in one hand, bend sideways, return to upright." },
        ],
      },
      {
        title: "Shoulders",
        duration: "40 min",
        exercises: [
          { name: "Arnold Press", sets: "4", reps: "10", videoUrl: "/exercises/Arnold_Press_4_202603241831.mp4", instructions: "Start with palms facing you, rotate and press overhead in one smooth motion." },
          { name: "Lateral Raise (Slow)", sets: "4", reps: "12", videoUrl: "/exercises/Lateral_Raise_Slow_202603241830.mp4", instructions: "Raise dumbbells slowly to the sides, 3 seconds up, 3 seconds down." },
          { name: "Rear Delt Fly", sets: "3", reps: "15", videoUrl: "/exercises/Rear_Delt_Fly_202603241831.mp4", instructions: "Bend forward, raise dumbbells to the sides squeezing shoulder blades." },
          { name: "Band Pull Apart", sets: "3", reps: "20", videoUrl: "/exercises/Band_Pull_Apart_202603241831.mp4", instructions: "Hold band in front, pull it apart by squeezing shoulder blades together." },
        ],
      },
    ],
  },
  {
    day: "Friday",
    label: "FRI",
    focus: "Abs + Full Upper Body",
    colorClass: "day-friday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Hanging / Bench Leg Raise", sets: "4", reps: "15", videoUrl: "/exercises/Hanging_Bench_Leg_202603241828.mp4", instructions: "Raise legs while hanging or lying on bench, lower with control." },
          { name: "Crunch + Hold", sets: "3", reps: "15", videoUrl: "/exercises/Crunch_hold_3_202603241828.mp4", instructions: "Crunch up and hold at the top for 2 seconds before lowering." },
          { name: "Plank Hold", sets: "3", reps: "1 min", videoUrl: "/exercises/Plank_hold_final_202603241831.mp4", instructions: "Maintain forearm plank with maximum tension throughout." },
        ],
      },
      {
        title: "Upper Body",
        duration: "40 min",
        exercises: [
          { name: "Bench Press", sets: "4", reps: "8", videoUrl: "/exercises/Barbell_bench_press_202603241831.mp4", instructions: "Barbell bench press with controlled tempo, full range of motion." },
          { name: "Shoulder Press", sets: "3", reps: "10", videoUrl: "/exercises/Dumbbell_Shoulder_Press_202603241830.mp4", instructions: "Press dumbbells overhead from shoulder height." },
          { name: "Dumbbell Rows", sets: "3", reps: "12", videoUrl: "/exercises/Dumbbell_rows_pull_202603241828.mp4", instructions: "Bend over, pull dumbbell to hip, squeezing lat at the top." },
          { name: "Push-ups (Max)", sets: "3", reps: "Max", videoUrl: "/exercises/Push-ups_Max_Reps_202603241830.mp4", instructions: "Perform push-ups to failure with strict form." },
        ],
      },
    ],
  },
  {
    day: "Saturday",
    label: "SAT",
    focus: "Abs + Legs (Light)",
    colorClass: "day-saturday",
    sections: [
      {
        title: "Abs",
        duration: "20 min",
        exercises: [
          { name: "Russian Twist", sets: "4", reps: "20", videoUrl: "/exercises/Russian_Twist_4_202603241829.mp4", instructions: "Sit at 45° angle, rotate torso side to side with a weight." },
          { name: "Bicycle Crunch", sets: "3", reps: "20", videoUrl: "/exercises/Bicycle_Crunch_3_202603241829.mp4", instructions: "Alternate elbow to opposite knee in a pedaling motion." },
          { name: "Plank Hold", sets: "3", reps: "1 min", videoUrl: "/exercises/Forearm_plank_hold_202603241831.mp4", instructions: "Final plank of the week — hold with full tension." },
        ],
      },
      {
        title: "Legs",
        duration: "40 min",
        exercises: [
          { name: "Squats (Barbell/Dumbbell)", sets: "4", reps: "12", videoUrl: "/exercises/Barbell_Dumbbell_Squats_202603241831.mp4", instructions: "Lower into squat until thighs are parallel, drive up through heels." },
          { name: "Lunges", sets: "3", reps: "12 each", videoUrl: "/exercises/Lunges_3_Sets_202603241831.mp4", instructions: "Step forward, lower back knee toward floor, push back to start." },
          { name: "Step-ups (Bench)", sets: "3", reps: "12", videoUrl: "/exercises/Step_ups_onto_202603241829.mp4", instructions: "Step onto a bench with one foot, drive up, step down. Alternate legs." },
          { name: "Calf Raises", sets: "4", reps: "20", videoUrl: "/exercises/Calf_Raises_4_202603241831.mp4", instructions: "Rise onto the balls of your feet, hold at the top, lower slowly." },
        ],
      },
    ],
  },
];
