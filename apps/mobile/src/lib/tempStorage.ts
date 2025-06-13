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

export const getAllOnboardingResponses = async (): Promise<Record<string, any>> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const onboardingKeys = keys.filter(k => k.startsWith('onboarding_'));
    const entries = await AsyncStorage.multiGet(onboardingKeys);
    return entries.reduce<Record<string, any>>((acc, [k, v]) => {
      try {
        acc[k.replace('onboarding_', '')] = v ? JSON.parse(v) : null;
      } catch (parseError) {
        console.error('[storage] JSON parse error for key:', k, parseError);
        acc[k.replace('onboarding_', '')] = null;
      }
      return acc;
    }, {});
  } catch (error) {
    console.error('[storage] Failed to collect onboarding responses', error);
    return {};
  }
}; 