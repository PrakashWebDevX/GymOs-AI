export const WORKOUT_SPLITS = {
  beginner: {
    name: 'Push Pull Legs', daysPerWeek: 3,
    days: [
      { label: 'Push Day', focus: 'Chest, Shoulders, Triceps', exercises: [
        { name: 'Bench Press', sets: 3, reps: '8-10', muscle: 'Chest', rest: '90s' },
        { name: 'Overhead Press', sets: 3, reps: '8-10', muscle: 'Shoulders', rest: '90s' },
        { name: 'Incline DB Press', sets: 3, reps: '10-12', muscle: 'Upper Chest', rest: '60s' },
        { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', muscle: 'Triceps', rest: '60s' },
        { name: 'Lateral Raises', sets: 3, reps: '15', muscle: 'Delts', rest: '45s' },
      ]},
      { label: 'Pull Day', focus: 'Back, Biceps, Rear Delts', exercises: [
        { name: 'Barbell Rows', sets: 3, reps: '8-10', muscle: 'Back', rest: '90s' },
        { name: 'Lat Pulldowns', sets: 3, reps: '10-12', muscle: 'Lats', rest: '60s' },
        { name: 'Face Pulls', sets: 3, reps: '15', muscle: 'Rear Delts', rest: '45s' },
        { name: 'Barbell Curls', sets: 3, reps: '10-12', muscle: 'Biceps', rest: '60s' },
        { name: 'Hammer Curls', sets: 3, reps: '12', muscle: 'Brachialis', rest: '45s' },
      ]},
      { label: 'Leg Day', focus: 'Quads, Hamstrings, Calves', exercises: [
        { name: 'Squats', sets: 3, reps: '8-10', muscle: 'Quads', rest: '120s' },
        { name: 'Romanian Deadlift', sets: 3, reps: '10', muscle: 'Hamstrings', rest: '90s' },
        { name: 'Leg Press', sets: 3, reps: '12', muscle: 'Quads', rest: '60s' },
        { name: 'Calf Raises', sets: 4, reps: '15-20', muscle: 'Calves', rest: '45s' },
        { name: 'Leg Curls', sets: 3, reps: '12', muscle: 'Hamstrings', rest: '60s' },
      ]},
    ],
  },
  intermediate: {
    name: 'Upper Lower Split', daysPerWeek: 4,
    days: [
      { label: 'Upper A', focus: 'Strength Focus', exercises: [
        { name: 'Bench Press', sets: 4, reps: '5', muscle: 'Chest', rest: '120s' },
        { name: 'Barbell Rows', sets: 4, reps: '5', muscle: 'Back', rest: '120s' },
        { name: 'Overhead Press', sets: 3, reps: '8', muscle: 'Shoulders', rest: '90s' },
        { name: 'Pull-ups', sets: 3, reps: '8-10', muscle: 'Lats', rest: '90s' },
        { name: 'Tricep Dips', sets: 3, reps: '10-12', muscle: 'Triceps', rest: '60s' },
      ]},
      { label: 'Lower A', focus: 'Strength Focus', exercises: [
        { name: 'Squats', sets: 4, reps: '5', muscle: 'Quads', rest: '120s' },
        { name: 'Deadlift', sets: 3, reps: '5', muscle: 'Posterior Chain', rest: '180s' },
        { name: 'Leg Press', sets: 3, reps: '10', muscle: 'Quads', rest: '90s' },
        { name: 'Leg Curls', sets: 3, reps: '10-12', muscle: 'Hamstrings', rest: '60s' },
        { name: 'Calf Raises', sets: 4, reps: '15', muscle: 'Calves', rest: '45s' },
      ]},
    ],
  },
  advanced: {
    name: 'Arnold Split', daysPerWeek: 6,
    days: [
      { label: 'Chest + Back', focus: 'Heavy Compound', exercises: [
        { name: 'Barbell Bench Press', sets: 5, reps: '5-8', muscle: 'Chest', rest: '120s' },
        { name: 'Weighted Pull-ups', sets: 5, reps: '6-8', muscle: 'Back', rest: '120s' },
        { name: 'Incline DB Press', sets: 4, reps: '8-10', muscle: 'Chest', rest: '90s' },
        { name: 'T-Bar Rows', sets: 4, reps: '8-10', muscle: 'Back', rest: '90s' },
        { name: 'Cable Crossovers', sets: 3, reps: '12-15', muscle: 'Chest', rest: '60s' },
      ]},
      { label: 'Shoulders + Arms', focus: 'Volume', exercises: [
        { name: 'Standing Barbell Press', sets: 4, reps: '6-8', muscle: 'Shoulders', rest: '120s' },
        { name: 'Lateral Raises', sets: 4, reps: '12', muscle: 'Side Delts', rest: '45s' },
        { name: 'Barbell Curls', sets: 4, reps: '8-10', muscle: 'Biceps', rest: '90s' },
        { name: 'Skull Crushers', sets: 4, reps: '8-10', muscle: 'Triceps', rest: '90s' },
      ]},
      { label: 'Legs', focus: 'Strength + Volume', exercises: [
        { name: 'Back Squats', sets: 5, reps: '5', muscle: 'Quads', rest: '180s' },
        { name: 'Deadlifts', sets: 4, reps: '5', muscle: 'Posterior', rest: '180s' },
        { name: 'Front Squats', sets: 3, reps: '8-10', muscle: 'Quads', rest: '90s' },
        { name: 'Nordic Curls', sets: 3, reps: '6-8', muscle: 'Hamstrings', rest: '90s' },
        { name: 'Calf Raises', sets: 5, reps: '15-20', muscle: 'Calves', rest: '45s' },
      ]},
    ],
  },
};
