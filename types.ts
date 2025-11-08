
export enum ActivityLevel {
  Sedentary = 'sedentary',
  Light = 'light',
  Moderate = 'moderate',
  Heavy = 'heavy',
}

export enum Gender {
  Male = 'male',
  Female = 'female',
}

export interface Profile {
  weight: number;
  height: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  tdee: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  isAI: boolean;
}

export type FoodLog = Record<string, FoodItem[]>;
