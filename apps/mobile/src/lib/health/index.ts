import { Platform, NativeModules } from 'react-native';

const { HealthKitBridge = {} } = NativeModules as { HealthKitBridge?: any };

export const isHealthKitAvailable = Platform.OS === 'ios' && !!HealthKitBridge;

export const requestHealthPermissions = async () => {
  if (!isHealthKitAvailable) {
    return;
  }

  const test = await HealthKitBridge.requestPermissions();

  console.log('HealthKitBridge', test);
};

export interface NutritionSample {
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  date: Date;
}

export const writeNutritionSample = async (sample: NutritionSample) => {
  if (!isHealthKitAvailable) return;

  await HealthKitBridge.saveNutritionSample({
    calories: sample.calories,
    proteinGrams: sample.proteinGrams,
    carbsGrams: sample.carbsGrams,
    fatGrams: sample.fatGrams,
    date: sample.date.toISOString(),
  });
}; 