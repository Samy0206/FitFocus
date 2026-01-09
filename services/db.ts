
import { UserProfile, FoodEntry, WaterEntry, ExerciseEntry, MeasurementEntry, CaffeineEntry } from '../types';

const KEYS = {
  USER: 'fitfocus_user',
  FOOD_LOG: 'fitfocus_food_log',
  WATER_LOG: 'fitfocus_water_log',
  EXERCISE_LOG: 'fitfocus_exercise_log',
  WEIGHT_LOG: 'fitfocus_weight_log',
  CAFFEINE_LOG: 'fitfocus_caffeine_log',
  AUTH: 'fitfocus_auth_token'
};

export const db = {
  saveUser: (user: UserProfile) => localStorage.setItem(KEYS.USER, JSON.stringify(user)),
  getUser: (): UserProfile | null => {
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  
  saveFood: (entry: FoodEntry) => {
    const logs = db.getFoodLogs();
    localStorage.setItem(KEYS.FOOD_LOG, JSON.stringify([entry, ...logs]));
  },
  getFoodLogs: (): FoodEntry[] => JSON.parse(localStorage.getItem(KEYS.FOOD_LOG) || '[]'),
  deleteFood: (id: string) => {
    const logs = db.getFoodLogs().filter(e => e.id !== id);
    localStorage.setItem(KEYS.FOOD_LOG, JSON.stringify(logs));
  },

  saveWater: (entry: WaterEntry) => {
    const logs = db.getWaterLogs();
    localStorage.setItem(KEYS.WATER_LOG, JSON.stringify([entry, ...logs]));
  },
  getWaterLogs: (): WaterEntry[] => JSON.parse(localStorage.getItem(KEYS.WATER_LOG) || '[]'),

  saveCaffeine: (entry: CaffeineEntry) => {
    const logs = db.getCaffeineLogs();
    localStorage.setItem(KEYS.CAFFEINE_LOG, JSON.stringify([entry, ...logs]));
  },
  getCaffeineLogs: (): CaffeineEntry[] => JSON.parse(localStorage.getItem(KEYS.CAFFEINE_LOG) || '[]'),

  saveExercise: (entry: ExerciseEntry) => {
    const logs = db.getExerciseLogs();
    localStorage.setItem(KEYS.EXERCISE_LOG, JSON.stringify([entry, ...logs]));
  },
  getExerciseLogs: (): ExerciseEntry[] => JSON.parse(localStorage.getItem(KEYS.EXERCISE_LOG) || '[]'),

  saveWeight: (entry: MeasurementEntry) => {
    const logs = db.getWeightLogs();
    localStorage.setItem(KEYS.WEIGHT_LOG, JSON.stringify([entry, ...logs]));
  },
  getWeightLogs: (): MeasurementEntry[] => JSON.parse(localStorage.getItem(KEYS.WEIGHT_LOG) || '[]'),

  clearAll: () => Object.values(KEYS).forEach(k => localStorage.removeItem(k))
};
