
export enum Gender { MALE = 'Männlich', FEMALE = 'Weiblich', OTHER = 'Divers' }
export enum ActivityLevel { 
  SEDENTARY = 'Sitzend', LIGHT = 'Leicht Aktiv', MODERATE = 'Mäßig Aktiv', VERY = 'Sehr Aktiv', EXTRA = 'Extrem Aktiv' 
}
export enum Goal { LOSE_WEIGHT = 'Abnehmen', MAINTAIN = 'Gewicht halten', GAIN_MUSCLE = 'Muskelaufbau', FASTING = 'Intervallfasten' }
export enum DietType { EVERYTHING = 'Allesesser', VEGETARIAN = 'Vegetarisch', VEGAN = 'Vegan', KETO = 'Keto', PALEO = 'Paleo', LOW_CARB = 'Low Carb' }

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  weight: number;
  height: number;
  activityLevel: ActivityLevel;
  goal: Goal;
  targetWeight: number;
  manualCalorieGoal?: number;
  dietPreference: DietType;
  waterGoal: number; 
  caffeineGoal: number;
  mealFrequency: number;
  streak: number;
  xp: number;
  level: number;
  joinedDate: number;
  preferences: {
    notifications: boolean;
    metricUnits: boolean;
    darkMode: boolean;
    syncHealth: boolean;
    privateProfile: boolean;
  };
}

// Added FoodAnalysisResult to resolve missing export error
export interface FoodAnalysisResult {
  name: string;
  brand?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  feedback: string;
  confidence: number;
  followUpQuestions?: string[];
  alternatives?: {
    name: string;
    calories: number;
    reason: string;
  }[];
}

export interface FoodEntry {
  id: string;
  name: string;
  brand?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  timestamp: number;
  mealType: 'Frühstück' | 'Mittagessen' | 'Abendessen' | 'Snack';
  feedback?: string;
}

export interface ExerciseEntry {
  id: string;
  name: string;
  duration: number; // minutes
  caloriesBurned: number;
  type: 'Cardio' | 'Kraft' | 'Yoga' | 'Andere';
  timestamp: number;
}

export interface MeasurementEntry {
  weight: number;
  neck?: number;
  waist?: number;
  hips?: number;
  timestamp: number;
}

export interface WaterEntry { amount: number; timestamp: number; }
export interface CaffeineEntry { amount: number; timestamp: number; }

export interface Challenge {
  id: string;
  title: string;
  description: string;
  reward: number;
  progress: number;
  target: number;
  type: 'water' | 'steps' | 'calories';
}

export interface ChatMessage { role: 'user' | 'model'; text: string; }
