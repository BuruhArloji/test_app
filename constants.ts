
import { ActivityLevel } from './types';

export const ACTIVITY_LEVEL_MULTIPLIERS: Record<ActivityLevel, number> = {
  [ActivityLevel.Sedentary]: 1.2,
  [ActivityLevel.Light]: 1.375,
  [ActivityLevel.Moderate]: 1.55,
  [ActivityLevel.Heavy]: 1.725,
};
