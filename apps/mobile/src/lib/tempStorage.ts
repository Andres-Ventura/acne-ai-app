import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveOnboardingResponse = async (
  key: string,
  value: any,
): Promise<void> => {
  try {
    await AsyncStorage.setItem(`onboarding_${key}`, JSON.stringify(value));
  } catch (error) {
    console.error('[storage] Failed to persist onboarding response', error);
  }
};

export const getOnboardingResponse = async (
  key: string,
): Promise<any | null> => {
  try {
    const stored = await AsyncStorage.getItem(`onboarding_${key}`);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('[storage] Failed to read onboarding response', error);
    return null;
  }
};

export const getAllOnboardingResponses = async (): Promise<Record<string, any>> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const onboardingKeys = keys.filter(k => k.startsWith('onboarding_'));
    const entries = await AsyncStorage.multiGet(onboardingKeys);
    return entries.reduce<Record<string, any>>((acc, [k, v]) => {
      acc[k.replace('onboarding_', '')] = v ? JSON.parse(v) : null;
      return acc;
    }, {});
  } catch (error) {
    console.error('[storage] Failed to collect onboarding responses', error);
    return {};
  }
}; 