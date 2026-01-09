
import { UserProfile, Gender, ActivityLevel, Goal } from '../types';
import { ACTIVITY_MULTIPLIERS } from '../constants';

export const calculateBMR = (profile: UserProfile): number => {
  const { weight, height, age, gender } = profile;
  // Mifflin-St Jeor Equation
  if (gender === Gender.MALE) {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

export const calculateTDEE = (profile: UserProfile): number => {
  const bmr = calculateBMR(profile);
  const multiplier = ACTIVITY_MULTIPLIERS[profile.activityLevel] || 1.2;
  return Math.round(bmr * multiplier);
};

export const suggestCalorieGoal = (profile: UserProfile): number => {
  const tdee = calculateTDEE(profile);
  switch (profile.goal) {
    case Goal.LOSE_WEIGHT:
      return Math.max(1200, tdee - 500); // 500 kcal deficit
    case Goal.GAIN_MUSCLE:
      return tdee + 300; // 300 kcal surplus
    default:
      return tdee;
  }
};

export const calculateMacros = (calories: number) => {
  // Balanced: 30% Protein, 40% Carbs, 30% Fat
  return {
    protein: Math.round((calories * 0.3) / 4),
    carbs: Math.round((calories * 0.4) / 4),
    fat: Math.round((calories * 0.3) / 9),
  };
};
