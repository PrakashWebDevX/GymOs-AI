// ─── Fitness Constants ───────────────────────────────────────────────────────

export const GOALS = [
  { value: 'muscle_gain', label: 'Muscle Gain', icon: '💪', calAdjust: +300, timeline: '12–16 weeks' },
  { value: 'fat_loss',    label: 'Fat Loss',    icon: '🔥', calAdjust: -500, timeline: '8–12 weeks'  },
  { value: 'lean_bulk',   label: 'Lean Bulk',   icon: '⚖️', calAdjust: +200, timeline: '16–20 weeks' },
  { value: 'weight_loss', label: 'Weight Loss', icon: '📉', calAdjust: -400, timeline: '10–14 weeks' },
  { value: 'maintenance', label: 'Maintenance', icon: '🎯', calAdjust:    0, timeline: 'Ongoing'     },
];

export const ACTIVITY_LEVELS = [
  { value: 'sedentary',    label: 'Sedentary',    icon: '😴', multiplier: 1.2  },
  { value: 'light',        label: 'Light',         icon: '🚶', multiplier: 1.375 },
  { value: 'moderate',     label: 'Moderate',      icon: '🏃', multiplier: 1.55 },
  { value: 'active',       label: 'Active',        icon: '⚡', multiplier: 1.725 },
  { value: 'very_active',  label: 'Very Active',   icon: '🔥', multiplier: 1.9  },
];

export const FOOD_PREFERENCES = [
  { value: 'non_veg',    label: 'Non-Veg',     icon: '🍗' },
  { value: 'veg',        label: 'Vegetarian',  icon: '🥦' },
  { value: 'eggetarian', label: 'Eggetarian',  icon: '🥚' },
  { value: 'vegan',      label: 'Vegan',       icon: '🌱' },
];

export const EXPERIENCE_LEVELS = [
  { value: 'beginner',     label: 'Beginner',     icon: '🌱', baseScore: 70 },
  { value: 'intermediate', label: 'Intermediate', icon: '🔥', baseScore: 80 },
  { value: 'advanced',     label: 'Advanced',     icon: '⚡', baseScore: 90 },
];

export const BUDGET_OPTIONS = [
  { value: '100',       label: '₹100/day'  },
  { value: '200',       label: '₹200/day'  },
  { value: '300',       label: '₹300/day'  },
  { value: '500',       label: '₹500/day'  },
  { value: 'unlimited', label: 'Unlimited' },
];

export const WORKOUT_SPLITS = {
  beginner: {
    name: 'Push Pull Legs',
    daysPerWeek: 3,
    days: [
      {
        label: 'Push Day',
        focus: 'Chest, Shoulders, Triceps',
        exercises: [
          { name: 'Bench Press',       sets: 3, reps: '8–10', muscle: 'Chest',       rest: '90s' },
          { name: 'Overhead Press',    sets: 3, reps: '8–10', muscle: 'Shoulders',   rest: '90s' },
          { name: 'Incline DB Press',  sets: 3, reps: '10–12',muscle: 'Upper Chest', rest: '60s' },
          { name: 'Tricep Pushdowns',  sets: 3, reps: '12–15',muscle: 'Triceps',     rest: '60s' },
          { name: 'Lateral Raises',    sets: 3, reps: '15',    muscle: 'Delts',       rest: '45s' },
        ]
      },
      {
        label: 'Pull Day',
        focus: 'Back, Biceps, Rear Delts',
        exercises: [
          { name: 'Barbell Rows',    sets: 3, reps: '8–10', muscle: 'Back',       rest: '90s' },
          { name: 'Lat Pulldowns',   sets: 3, reps: '10–12',muscle: 'Lats',       rest: '60s' },
          { name: 'Face Pulls',      sets: 3, reps: '15',    muscle: 'Rear Delts',rest: '45s' },
          { name: 'Barbell Curls',   sets: 3, reps: '10–12',muscle: 'Biceps',     rest: '60s' },
          { name: 'Hammer Curls',    sets: 3, reps: '12',    muscle: 'Brachialis',rest: '45s' },
        ]
      },
      {
        label: 'Leg Day',
        focus: 'Quads, Hamstrings, Calves',
        exercises: [
          { name: 'Squats',               sets: 3, reps: '8–10', muscle: 'Quads',      rest: '120s' },
          { name: 'Romanian Deadlift',    sets: 3, reps: '10',    muscle: 'Hamstrings', rest: '90s'  },
          { name: 'Leg Press',            sets: 3, reps: '12',    muscle: 'Quads',      rest: '60s'  },
          { name: 'Leg Curls',            sets: 3, reps: '12',    muscle: 'Hamstrings', rest: '60s'  },
          { name: 'Standing Calf Raises', sets: 4, reps: '15–20', muscle: 'Calves',     rest: '45s'  },
        ]
      }
    ]
  },
  intermediate: {
    name: 'Upper Lower Split',
    daysPerWeek: 4,
    days: [
      {
        label: 'Upper A',
        focus: 'Strength Focus',
        exercises: [
          { name: 'Bench Press',      sets: 4, reps: '5',      muscle: 'Chest',    rest: '120s' },
          { name: 'Barbell Rows',     sets: 4, reps: '5',      muscle: 'Back',     rest: '120s' },
          { name: 'Overhead Press',   sets: 3, reps: '8',      muscle: 'Shoulders',rest: '90s'  },
          { name: 'Pull-ups',         sets: 3, reps: '8–10',   muscle: 'Lats',     rest: '90s'  },
          { name: 'Tricep Dips',      sets: 3, reps: '10–12',  muscle: 'Triceps',  rest: '60s'  },
          { name: 'EZ Bar Curls',     sets: 3, reps: '10–12',  muscle: 'Biceps',   rest: '60s'  },
        ]
      },
      {
        label: 'Lower A',
        focus: 'Strength Focus',
        exercises: [
          { name: 'Squats',           sets: 4, reps: '5',      muscle: 'Quads',    rest: '120s' },
          { name: 'Deadlift',         sets: 3, reps: '5',      muscle: 'Posterior',rest: '180s' },
          { name: 'Leg Press',        sets: 3, reps: '10',     muscle: 'Quads',    rest: '90s'  },
          { name: 'Leg Curls',        sets: 3, reps: '10–12',  muscle: 'Hamstrings',rest: '60s' },
          { name: 'Calf Raises',      sets: 4, reps: '15',     muscle: 'Calves',   rest: '45s'  },
        ]
      },
      {
        label: 'Upper B',
        focus: 'Hypertrophy Focus',
        exercises: [
          { name: 'Incline DB Press', sets: 4, reps: '10–12',  muscle: 'Upper Chest',rest: '60s' },
          { name: 'Cable Rows',       sets: 4, reps: '10–12',  muscle: 'Back',      rest: '60s' },
          { name: 'DB Shoulder Press',sets: 3, reps: '12–15',  muscle: 'Shoulders', rest: '60s' },
          { name: 'Lat Pulldowns',    sets: 3, reps: '12–15',  muscle: 'Lats',      rest: '60s' },
          { name: 'Cable Flyes',      sets: 3, reps: '15',     muscle: 'Chest',     rest: '45s' },
          { name: 'Face Pulls',       sets: 3, reps: '15–20',  muscle: 'Rear Delts',rest: '45s' },
        ]
      },
      {
        label: 'Lower B',
        focus: 'Hypertrophy Focus',
        exercises: [
          { name: 'Hack Squats',         sets: 4, reps: '10–12',  muscle: 'Quads',     rest: '60s' },
          { name: 'Romanian Deadlift',   sets: 4, reps: '10–12',  muscle: 'Hamstrings',rest: '60s' },
          { name: 'Leg Extensions',      sets: 3, reps: '15',     muscle: 'Quads',     rest: '45s' },
          { name: 'Lying Leg Curls',     sets: 3, reps: '12–15',  muscle: 'Hamstrings',rest: '45s' },
          { name: 'Seated Calf Raises',  sets: 4, reps: '15–20',  muscle: 'Calves',    rest: '45s' },
        ]
      }
    ]
  },
  advanced: {
    name: 'Arnold Split',
    daysPerWeek: 6,
    days: [
      {
        label: 'Chest + Back',
        focus: 'Heavy Compound',
        exercises: [
          { name: 'Barbell Bench Press', sets: 5, reps: '5–8',  muscle: 'Chest',rest: '120s' },
          { name: 'Weighted Pull-ups',   sets: 5, reps: '6–8',  muscle: 'Back', rest: '120s' },
          { name: 'Incline DB Press',    sets: 4, reps: '8–10', muscle: 'Chest',rest: '90s'  },
          { name: 'T-Bar Rows',          sets: 4, reps: '8–10', muscle: 'Back', rest: '90s'  },
          { name: 'Cable Crossovers',    sets: 3, reps: '12–15',muscle: 'Chest',rest: '60s'  },
          { name: 'Straight Arm Pulldowns',sets:3,reps: '12–15',muscle: 'Lats', rest: '60s'  },
        ]
      },
      {
        label: 'Shoulders + Arms',
        focus: 'Volume',
        exercises: [
          { name: 'Standing Barbell Press',sets:4,reps:'6–8',  muscle:'Shoulders',rest:'120s'},
          { name: 'Dumbbell Laterals',    sets: 4, reps: '12',  muscle:'Side Delts',rest:'45s'},
          { name: 'Barbell Curls',        sets: 4, reps: '8–10',muscle:'Biceps',   rest:'90s' },
          { name: 'Skull Crushers',       sets: 4, reps: '8–10',muscle:'Triceps',  rest:'90s' },
          { name: 'Hammer Curls',         sets: 3, reps: '12',  muscle:'Brachialis',rest:'60s'},
          { name: 'Overhead Extensions', sets: 3, reps: '12',  muscle:'Triceps',  rest:'60s' },
        ]
      },
      {
        label: 'Legs',
        focus: 'Strength + Volume',
        exercises: [
          { name: 'Back Squats',          sets: 5, reps: '5',    muscle:'Quads',    rest:'180s'},
          { name: 'Deadlifts',            sets: 4, reps: '5',    muscle:'Posterior',rest:'180s'},
          { name: 'Front Squats',         sets: 3, reps: '8–10', muscle:'Quads',    rest:'90s' },
          { name: 'Nordic Leg Curls',     sets: 3, reps: '6–8',  muscle:'Hamstrings',rest:'90s'},
          { name: 'Walking Lunges',       sets: 3, reps: '12 each',muscle:'Quads',  rest:'60s' },
          { name: 'Calf Raises',          sets: 5, reps: '15–20', muscle:'Calves',  rest:'45s' },
        ]
      }
    ]
  }
};

export const SUPPLEMENTS = [
  {
    id: 'creatine',
    name: 'Creatine Monohydrate',
    icon: '⚡',
    dose: '5g daily',
    timing: 'Any time consistently',
    color: 'rgba(255,77,46,0.1)',
    benefits: ['Increased strength', 'Better power output', 'Muscle volumization'],
    note: 'Most research-backed supplement. Loading phase (20g/5 days) optional but not necessary.',
    waterNote: 'Drink extra 500ml water when supplementing creatine.'
  },
  {
    id: 'whey',
    name: 'Whey Protein',
    icon: '🥤',
    dose: '25–30g per serving',
    timing: 'Post-workout (within 30 min)',
    color: 'rgba(68,138,255,0.1)',
    benefits: ['Fast absorption', 'High BCAA content', 'Muscle protein synthesis'],
    note: 'Best used to hit daily protein targets. Real food first — supplements second.'
  },
  {
    id: 'vitamin_d',
    name: 'Vitamin D3 + K2',
    icon: '☀️',
    dose: '2000–4000 IU D3 + 100mcg K2',
    timing: 'With morning meal (fat-soluble)',
    color: 'rgba(255,140,66,0.1)',
    benefits: ['Testosterone support', 'Immune function', 'Bone density', 'Mood'],
    note: 'Most Indians are deficient. Get bloodwork done to determine optimal dose.'
  },
  {
    id: 'fish_oil',
    name: 'Omega-3 Fish Oil',
    icon: '🐟',
    dose: '2–3g EPA+DHA daily',
    timing: 'With meals to reduce fishy aftertaste',
    color: 'rgba(0,230,118,0.1)',
    benefits: ['Reduces inflammation', 'Joint health', 'Cardiovascular health', 'Recovery'],
    note: 'Look for combined EPA+DHA on the label, not just total fish oil.'
  },
  {
    id: 'multivitamin',
    name: 'Multivitamin',
    icon: '💊',
    dose: '1 tablet/capsule daily',
    timing: 'With breakfast',
    color: 'rgba(224,64,251,0.1)',
    benefits: ['Fills micronutrient gaps', 'Energy metabolism', 'Immune support'],
    note: 'Insurance policy for your diet. Cannot replace whole food micronutrients.'
  }
];

export const FOODS_DATABASE = {
  protein: [
    { name: 'Chicken Breast', protein: 31, calories: 165, per: '100g', cost: 35, emoji: '🍗' },
    { name: 'Whole Eggs',     protein: 13, calories: 155, per: '100g', cost: 8,  emoji: '🥚' },
    { name: 'Paneer',         protein: 18, calories: 265, per: '100g', cost: 40, emoji: '🧀' },
    { name: 'Tofu',           protein: 17, calories: 144, per: '100g', cost: 25, emoji: '🟨' },
    { name: 'Soya Chunks',    protein: 52, calories: 345, per: '100g', cost: 10, emoji: '🫘' },
    { name: 'Greek Yogurt',   protein: 10, calories: 59,  per: '100g', cost: 20, emoji: '🥛' },
    { name: 'Tuna (canned)',  protein: 30, calories: 116, per: '100g', cost: 30, emoji: '🐟' },
  ],
  carbs: [
    { name: 'Brown Rice',     carbs: 77, calories: 362, per: '100g', cost: 8,  emoji: '🍚' },
    { name: 'Oats',           carbs: 66, calories: 389, per: '100g', cost: 12, emoji: '🌾' },
    { name: 'Sweet Potato',   carbs: 20, calories: 86,  per: '100g', cost: 15, emoji: '🍠' },
    { name: 'Banana',         carbs: 23, calories: 89,  per: '100g', cost: 5,  emoji: '🍌' },
    { name: 'Chapati',        carbs: 52, calories: 297, per: '100g', cost: 5,  emoji: '🫓' },
  ],
  fats: [
    { name: 'Peanut Butter',  fats: 50, calories: 588, per: '100g', cost: 25, emoji: '🥜' },
    { name: 'Almonds',        fats: 49, calories: 579, per: '100g', cost: 80, emoji: '🌰' },
    { name: 'Walnuts',        fats: 65, calories: 654, per: '100g', cost: 90, emoji: '🫘' },
    { name: 'Olive Oil',      fats: 100,calories: 884, per: '100ml',cost: 60, emoji: '🫒' },
  ]
};

export const DAILY_MISSIONS = [
  { id: 'water',   name: 'Drink Water Goal',     icon: '💧', xp: 30, category: 'hydration' },
  { id: 'workout', name: 'Complete Workout',      icon: '🏋️', xp: 50, category: 'fitness'   },
  { id: 'protein', name: 'Hit Protein Goal',      icon: '🥩', xp: 40, category: 'nutrition' },
  { id: 'sleep',   name: 'Sleep 8 Hours',         icon: '😴', xp: 30, category: 'recovery'  },
  { id: 'steps',   name: 'Walk 8,000 Steps',      icon: '👟', xp: 30, category: 'cardio'    },
];

export const ACHIEVEMENTS = [
  { id: 'first_workout',   name: 'First Rep',        icon: '💪', desc: 'Complete your first workout',     xpReq: 0,    streakReq: 0  },
  { id: 'streak_7',        name: '7 Day Streak',     icon: '🔥', desc: '7 consecutive active days',       xpReq: 0,    streakReq: 7  },
  { id: 'streak_30',       name: 'Month Warrior',    icon: '🏆', desc: '30 consecutive active days',      xpReq: 0,    streakReq: 30 },
  { id: 'protein_king',    name: 'Protein King',     icon: '🥩', desc: 'Hit protein goal 7 days in a row',xpReq: 500,  streakReq: 0  },
  { id: 'workouts_10',     name: '10 Workouts',      icon: '⚡', desc: 'Complete 10 total workouts',      xpReq: 500,  streakReq: 0  },
  { id: 'workouts_100',    name: 'Century Club',     icon: '💯', desc: 'Complete 100 workouts',           xpReq: 5000, streakReq: 0  },
  { id: 'xp_1000',         name: 'XP Collector',     icon: '⭐', desc: 'Earn 1000 total XP',              xpReq: 1000, streakReq: 0  },
  { id: 'goal_crusher',    name: 'Goal Crusher',     icon: '🎯', desc: 'Complete your first fitness goal',xpReq: 2000, streakReq: 0  },
  { id: 'hydration_hero',  name: 'Hydration Hero',   icon: '💧', desc: 'Hit water goal 14 days',          xpReq: 800,  streakReq: 0  },
];

export const XP_LEVELS = [
  { level: 1,  name: 'Rookie',        minXP: 0     },
  { level: 2,  name: 'Beginner',      minXP: 200   },
  { level: 3,  name: 'Committed',     minXP: 500   },
  { level: 4,  name: 'Consistent',    minXP: 1000  },
  { level: 5,  name: 'Intermediate',  minXP: 2000  },
  { level: 6,  name: 'Dedicated',     minXP: 3500  },
  { level: 7,  name: 'Advanced',      minXP: 5500  },
  { level: 8,  name: 'Expert',        minXP: 8000  },
  { level: 9,  name: 'Elite',         minXP: 12000 },
  { level: 10, name: 'Legend',        minXP: 20000 },
];
