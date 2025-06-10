import 'react-native-reanimated';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import './src/lib/i18n'; // Initialize i18n
  import OnboardingScreen from './src/screens/onboarding/OnboardingScreen';  
  import QuestionnaireGenderScreen from './src/screens/onboarding/QuestionnaireGenderScreen';
  import QuestionnaireAgeScreen from './src/screens/onboarding/QuestionnaireAgeScreen';
  import QuestionnaireHowHeardScreen from './src/screens/onboarding/QuestionnaireHowHeardScreen';
  import QuestionnaireTriedAppsScreen from './src/screens/onboarding/QuestionnaireTriedAppsScreen';
  import AcneLongTermResultsScreen from './src/screens/onboarding/AcneLongTermResultsScreen';
  import QuestionnaireSkinConcernsScreen from './src/screens/onboarding/QuestionnaireSkinConcernsScreen';
  import QuestionnaireSkinSensitivityScreen from './src/screens/onboarding/QuestionnaireSkinSensitivityScreen';
  import QuestionnaireSunExposureScreen from './src/screens/onboarding/QuestionnaireSunExposureScreen';
  import QuestionnaireClearSkinBarriersScreen from './src/screens/onboarding/QuestionnaireClearSkinBarriersScreen';
  import AcneClearerSkinFasterScreen from './src/screens/onboarding/AcneClearerSkinFasterScreen';
  import QuestionnaireDietScreen from './src/screens/onboarding/QuestionnaireDietScreen';
  import QuestionnaireAccomplishScreen from './src/screens/onboarding/QuestionnaireAccomplishScreen';
import AcneGreatClearSkinPotentialScreen from './src/screens/onboarding/AcneGreatClearSkinPotentialScreen';
import WeHonorYourTrustScreen from './src/screens/onboarding/WeHonorYourTrustScreen';
import ConnectToMyFitnessPalScreen from './src/screens/onboarding/ConnectToMyFitnessPalScreen';
import NotificationsReminderScreen from '@/screens/onboarding/NotificationsReminderScreen';
import GiveUsARatingScreen from '@/screens/onboarding/GiveUsARatingScreen';
import DoYouHaveAReferralCodeScreen from '@/screens/onboarding/DoYouHaveAReferralCodeScreen';
import SkinAnalysisScreen from '@/screens/onboarding/SkinAnalysisScreen';
import TakeASelfieScreen from '@/screens/onboarding/TakeASelfieScreen';
import WeAreGettingEverythingReadyScreen from '@/screens/onboarding/WeAreGettingEverythingReadyScreen';
import CongratulationCustomPlanReadyScreen from '@/screens/onboarding/CongratulationCustomPlanReady';
import WeWantYouToTryAcenAIForFreeScreen from '@/screens/onboarding/WeWantYouToTryAcenAIForFreeScreen';
import WillSendReminderWhenTrialEndsScreen from '@/screens/onboarding/WillSendReminderWhenTrialEndsScreen';
import StartYourThreeDayFreeTrialScreen from '@/screens/onboarding/StartYourThreeDayFreeTrialScreen';
import UnlockAcneAIToReachYourGoalsFasterScreen from '@/screens/onboarding/UnlockAcneAIToReachYourGoalsFasterScreen';
import WinExclusiveOffersScreen from '@/screens/onboarding/WinExclusiveOffersScreen';
import OneTimeOfferScreen from '@/screens/onboarding/OneTimeOfferScreen';
import CreateAnAccountScreen from '@/screens/onboarding/CreateAnAccountScreen';
import DashboardScreen from '@/screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="QuestionnaireGender" component={QuestionnaireGenderScreen} />
        <Stack.Screen name="QuestionnaireAge" component={QuestionnaireAgeScreen} />
        <Stack.Screen name="QuestionnaireHowHeard" component={QuestionnaireHowHeardScreen} />
        <Stack.Screen name="QuestionnaireTriedApps" component={QuestionnaireTriedAppsScreen} />
        <Stack.Screen name="AcneLongTermResults" component={AcneLongTermResultsScreen} />
        <Stack.Screen name="QuestionnaireSkinConcerns" component={QuestionnaireSkinConcernsScreen} />
        <Stack.Screen name="QuestionnaireSkinSensitivity" component={QuestionnaireSkinSensitivityScreen} />
        <Stack.Screen name="QuestionnaireSunExposure" component={QuestionnaireSunExposureScreen} />
        <Stack.Screen name="QuestionnaireClearSkinBarriers" component={QuestionnaireClearSkinBarriersScreen} />
        <Stack.Screen name="AcneClearerSkinFaster" component={AcneClearerSkinFasterScreen} />
        <Stack.Screen name="QuestionnaireDiet" component={QuestionnaireDietScreen} />
        <Stack.Screen name="QuestionnaireAccomplish" component={QuestionnaireAccomplishScreen} />
        <Stack.Screen name="AcneGreatClearSkinPotential" component={AcneGreatClearSkinPotentialScreen} />
        <Stack.Screen name="WeHonorYourTrust" component={WeHonorYourTrustScreen} />
        <Stack.Screen name="ConnectToMyFitnessPal" component={ConnectToMyFitnessPalScreen} />
        <Stack.Screen name="GiveUsARating" component={GiveUsARatingScreen} />
        <Stack.Screen name="NotificationsReminder" component={NotificationsReminderScreen} />
        <Stack.Screen name="DoYouHaveAReferralCode" component={DoYouHaveAReferralCodeScreen} />
        <Stack.Screen name="SkinAnalysis" component={SkinAnalysisScreen} />
        <Stack.Screen name="TakeASelfie" component={TakeASelfieScreen} />
        <Stack.Screen name="WeAreGettingEverythingReady" component={WeAreGettingEverythingReadyScreen} />
        <Stack.Screen name="CongratulationCustomPlanReady" component={CongratulationCustomPlanReadyScreen} />
        <Stack.Screen name="WeWantYouToTryAcenAIForFree" component={WeWantYouToTryAcenAIForFreeScreen} />
        <Stack.Screen name="WillSendReminderWhenTrialEnds" component={WillSendReminderWhenTrialEndsScreen} />
        <Stack.Screen name="StartYourThreeDayFreeTrial" component={StartYourThreeDayFreeTrialScreen} />
        <Stack.Screen name="UnlockAcneAIToReachYourGoalsFaster" component={UnlockAcneAIToReachYourGoalsFasterScreen} />
        <Stack.Screen name="WinExclusiveOffers" component={WinExclusiveOffersScreen} />
        <Stack.Screen name="OneTimeOffer" component={OneTimeOfferScreen} />
        <Stack.Screen name="CreateAnAccount" component={CreateAnAccountScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}