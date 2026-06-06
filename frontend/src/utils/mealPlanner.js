// ─── Smart Meal Planner ──────────────────────────────────────────────────────

const MEALS = {
  non_veg: {
    '100': [
      { time: 'Breakfast',   icon: '🍳', foods: '3 Boiled Eggs + Banana + Tea',        cals: 380, protein: 22, carbs: 35, fats: 14 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Black Coffee',                cals: 110, protein: 1,  carbs: 28, fats: 0  },
      { time: 'Lunch',       icon: '🍗', foods: 'Chicken Curry + 2 Chapati + Dal',      cals: 620, protein: 42, carbs: 58, fats: 18 },
      { time: 'Post-Workout',icon: '🥛', foods: '2 Boiled Eggs + Milk (250ml)',         cals: 260, protein: 22, carbs: 12, fats: 12 },
      { time: 'Snack',       icon: '🥜', foods: 'Peanuts (30g)',                        cals: 175, protein: 8,  carbs: 5,  fats: 14 },
      { time: 'Dinner',      icon: '🍽️', foods: 'Rice + Fish Curry + Salad',           cals: 540, protein: 35, carbs: 62, fats: 12 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk (250ml)',                         cals: 150, protein: 8,  carbs: 12, fats: 8  },
    ],
    '200': [
      { time: 'Breakfast',   icon: '🍳', foods: '4 Eggs + Oats (80g) + Banana + Milk', cals: 560, protein: 32, carbs: 65, fats: 16 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter (1 tbsp)',      cals: 220, protein: 4,  carbs: 30, fats: 8  },
      { time: 'Lunch',       icon: '🍗', foods: '200g Chicken + 1.5 Cup Rice + Salad', cals: 680, protein: 52, carbs: 70, fats: 14 },
      { time: 'Post-Workout',icon: '🥛', foods: 'Whey Shake + Banana',                 cals: 320, protein: 30, carbs: 38, fats: 3  },
      { time: 'Snack',       icon: '🥜', foods: 'Almonds (20g) + Greek Yogurt',        cals: 270, protein: 12, carbs: 10, fats: 16 },
      { time: 'Dinner',      icon: '🐟', foods: '150g Fish + Sweet Potato + Veggies',  cals: 520, protein: 38, carbs: 45, fats: 12 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk (300ml) + 2 Almonds',            cals: 195, protein: 11, carbs: 14, fats: 10 },
    ],
    '300': [
      { time: 'Breakfast',   icon: '🍳', foods: '5 Eggs + Oats + Milk + Banana + PB',  cals: 680, protein: 40, carbs: 72, fats: 22 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter + Honey',       cals: 280, protein: 5,  carbs: 42, fats: 9  },
      { time: 'Lunch',       icon: '🍗', foods: '250g Chicken + 2 Cup Rice + Dal',      cals: 820, protein: 62, carbs: 82, fats: 18 },
      { time: 'Post-Workout',icon: '🥛', foods: 'Whey Shake + Milk + Banana',           cals: 420, protein: 40, carbs: 48, fats: 6  },
      { time: 'Snack',       icon: '🥚', foods: '2 Eggs + Mixed Nuts (30g)',            cals: 310, protein: 18, carbs: 8,  fats: 22 },
      { time: 'Dinner',      icon: '🐟', foods: '200g Fish + Sweet Potato + Salad',     cals: 620, protein: 48, carbs: 52, fats: 14 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk (400ml) + Peanut Butter',         cals: 280, protein: 16, carbs: 18, fats: 14 },
    ],
    'unlimited': [
      { time: 'Breakfast',   icon: '🍳', foods: '5 Eggs + 100g Oats + Milk + Fruit',   cals: 720, protein: 42, carbs: 80, fats: 20 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Rice Cakes + PB + Banana + Coffee',    cals: 350, protein: 7,  carbs: 52, fats: 11 },
      { time: 'Lunch',       icon: '🍗', foods: '300g Chicken Breast + Rice + Veggies', cals: 920, protein: 70, carbs: 90, fats: 16 },
      { time: 'Post-Workout',icon: '🥛', foods: 'Whey + Milk + Banana + Creatine',      cals: 450, protein: 45, carbs: 52, fats: 5  },
      { time: 'Snack',       icon: '🥜', foods: 'Greek Yogurt + Mixed Nuts + Berries',  cals: 340, protein: 20, carbs: 20, fats: 18 },
      { time: 'Dinner',      icon: '🐟', foods: '250g Salmon + Quinoa + Vegetables',    cals: 680, protein: 52, carbs: 50, fats: 22 },
      { time: 'Before Bed',  icon: '🧀', foods: 'Cottage Cheese + Almonds + Milk',      cals: 320, protein: 28, carbs: 14, fats: 16 },
    ],
  },
  veg: {
    '200': [
      { time: 'Breakfast',   icon: '🥣', foods: 'Oats + Milk + Banana + Nuts',          cals: 520, protein: 18, carbs: 72, fats: 16 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter',               cals: 210, protein: 4,  carbs: 30, fats: 8  },
      { time: 'Lunch',       icon: '🍛', foods: 'Paneer Curry + 2 Chapati + Dal + Rice',cals: 720, protein: 32, carbs: 80, fats: 22 },
      { time: 'Post-Workout',icon: '🥛', foods: 'Milk (500ml) + Banana',                cals: 340, protein: 16, carbs: 44, fats: 8  },
      { time: 'Snack',       icon: '🥜', foods: 'Mixed Nuts + Curd (200g)',              cals: 280, protein: 12, carbs: 14, fats: 18 },
      { time: 'Dinner',      icon: '🥘', foods: 'Tofu Bhurji + Chapati + Sabzi',        cals: 560, protein: 28, carbs: 52, fats: 18 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk + Turmeric',                      cals: 160, protein: 8,  carbs: 12, fats: 8  },
    ],
    '300': [
      { time: 'Breakfast',   icon: '🥣', foods: '100g Oats + Milk + 2 Bananas + PB',   cals: 640, protein: 24, carbs: 88, fats: 20 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter + Dates',       cals: 280, protein: 5,  carbs: 42, fats: 9  },
      { time: 'Lunch',       icon: '🍛', foods: '200g Paneer + Rice + Dal + Salad',     cals: 840, protein: 42, carbs: 82, fats: 28 },
      { time: 'Post-Workout',icon: '🥛', foods: 'Soy Protein Shake + Milk',             cals: 360, protein: 34, carbs: 36, fats: 6  },
      { time: 'Snack',       icon: '🥜', foods: 'Greek Yogurt + Almonds + Fruit',       cals: 300, protein: 16, carbs: 24, fats: 14 },
      { time: 'Dinner',      icon: '🥘', foods: 'Tofu + Soya + Brown Rice + Veggies',   cals: 620, protein: 38, carbs: 64, fats: 16 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk (400ml) + Cashews',               cals: 240, protein: 14, carbs: 18, fats: 12 },
    ],
  },
  eggetarian: {
    '200': [
      { time: 'Breakfast',   icon: '🍳', foods: '4 Eggs + Oats + Milk',                 cals: 540, protein: 34, carbs: 52, fats: 18 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter',               cals: 210, protein: 4,  carbs: 30, fats: 8  },
      { time: 'Lunch',       icon: '🥘', foods: 'Egg Curry + Brown Rice + Dal',         cals: 660, protein: 36, carbs: 72, fats: 18 },
      { time: 'Post-Workout',icon: '🥚', foods: '3 Boiled Eggs + Banana',               cals: 280, protein: 22, carbs: 28, fats: 10 },
      { time: 'Snack',       icon: '🥜', foods: 'Peanuts + Greek Yogurt',               cals: 260, protein: 14, carbs: 12, fats: 16 },
      { time: 'Dinner',      icon: '🍳', foods: 'Egg Bhurji + 2 Chapati + Dal',         cals: 560, protein: 30, carbs: 54, fats: 18 },
      { time: 'Before Bed',  icon: '🥛', foods: 'Milk + Peanut Butter',                 cals: 180, protein: 10, carbs: 12, fats: 10 },
    ],
  },
  vegan: {
    '200': [
      { time: 'Breakfast',   icon: '🥣', foods: 'Oats + Soy Milk + Banana + Chia',     cals: 500, protein: 20, carbs: 70, fats: 14 },
      { time: 'Pre-Workout', icon: '🍌', foods: 'Banana + Peanut Butter',               cals: 210, protein: 4,  carbs: 30, fats: 8  },
      { time: 'Lunch',       icon: '🥘', foods: 'Soya Chunks + Brown Rice + Dal',       cals: 660, protein: 42, carbs: 76, fats: 10 },
      { time: 'Post-Workout',icon: '🥤', foods: 'Soy Protein Shake + Banana',           cals: 300, protein: 28, carbs: 36, fats: 4  },
      { time: 'Snack',       icon: '🥜', foods: 'Mixed Nuts + Soy Yogurt',              cals: 260, protein: 10, carbs: 16, fats: 18 },
      { time: 'Dinner',      icon: '🌿', foods: 'Tofu Stir Fry + Quinoa + Veggies',    cals: 540, protein: 32, carbs: 58, fats: 16 },
      { time: 'Before Bed',  icon: '🫘', foods: 'Soy Milk + Almonds',                  cals: 180, protein: 10, carbs: 12, fats: 10 },
    ],
  },
};

export function getMealPlan(foodPref, budget) {
  const prefPlans = MEALS[foodPref] ?? MEALS['non_veg'];
  // Find closest budget
  const budgetKeys = Object.keys(prefPlans);
  if (prefPlans[budget]) return prefPlans[budget];
  // Fallback to highest available or '200'
  return prefPlans[budgetKeys[budgetKeys.length - 1]] ?? MEALS['non_veg']['200'];
}

export function getMealTotals(meals) {
  return meals.reduce((acc, m) => ({
    cals:    acc.cals    + m.cals,
    protein: acc.protein + m.protein,
    carbs:   acc.carbs   + m.carbs,
    fats:    acc.fats    + m.fats,
  }), { cals: 0, protein: 0, carbs: 0, fats: 0 });
}

export function getGroceryList(foodPref, budget, days = 7) {
  const plan = getMealPlan(foodPref, budget);
  const items = new Map();

  plan.forEach(meal => {
    meal.foods.split('+').forEach(item => {
      const clean = item.trim().replace(/\(.*?\)/g, '').trim();
      if (clean && clean.length > 2) {
        items.set(clean, (items.get(clean) || 0) + days);
      }
    });
  });

  return Array.from(items.entries()).map(([item, qty]) => ({ item, qty: `${qty > 7 ? 'Daily' : `${qty}x`}` }));
}
