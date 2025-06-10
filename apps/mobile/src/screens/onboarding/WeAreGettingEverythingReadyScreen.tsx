import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

interface Option {
  title: string,
  subtitle: string,
  completed: boolean
}

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);

const WeAreGettingEverythingReadyScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    t('features.gettingReady.progress.customizingAcneAI'),
    t('features.gettingReady.progress.findingTheBestProducts'),
    t('features.gettingReady.progress.creatingRoutine'),
    t('features.gettingReady.progress.gettingReady')
  ];

  const options: Option[] = [
    {
      title: t('features.gettingReady.planPoints.detailedAnalysis'),
      subtitle: t('features.gettingReady.planPoints.detailedAnalysisSubtitle'),
      completed: currentStep >= 1
    },
    {
      title: t('features.gettingReady.planPoints.hydrationScore'),
      subtitle: t('features.gettingReady.planPoints.hydrationScoreSubtitle'),
      completed: currentStep >= 2
    },
    {
      title: t('features.gettingReady.planPoints.poorVisibility'),
      subtitle: t('features.gettingReady.planPoints.poorVisibilitySubtitle'),
      completed: currentStep >= 3
    },
    {
      title: t('features.gettingReady.planPoints.skinHealth'),
      subtitle: t('features.gettingReady.planPoints.skinHealthSubtitle'),
      completed: currentStep >= 4
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 4) {
          return prev + 1;
        } else {
          // Navigate to next screen after completion
          setTimeout(() => {
            navigation.navigate('CongratulationCustomPlanReady' as never);
          }, 1000);
          return prev;
        }
      });
    }, 1500); // Progress every 1.5 seconds

    return () => clearInterval(interval);
  }, [navigation]);

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <StyledView className="flex-1 justify-center items-center px-6">
        {/* Character Mascot */}
        <StyledView className="mb-8">
          <StyledImage 
            source={require('../../assets/main-character.png')}
            className="w-24 h-24"
            resizeMode="contain"
          />
        </StyledView>

        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-12 text-center">
          {t('features.gettingReady.title')}
        </StyledText>
        
        {/* Progress Bar */}
        <StyledView className="w-full h-3 bg-gray-200 rounded-full mb-8 overflow-hidden">
          <StyledView 
            className="h-3 rounded-full bg-[#5CBCBB]"
            style={{
              width: `${(currentStep / 4) * 100}%`
            }}
          />
        </StyledView>

        {/* Current Step Text */}
        <StyledText className="text-lg font-semibold text-gray-700 mb-12 text-center">
          {currentStep < steps.length ? steps[currentStep] : steps[steps.length - 1]}
        </StyledText>

        {/* Feature Cards */}
        <StyledView className="w-full space-y-4">
          {options.map((option: Option, index: number) => (
            <StyledView
              key={index}
              className="w-full bg-white rounded-2xl p-4 border border-gray-200 flex-row items-center"
            >
              <StyledView className="flex-1 mr-4">
                <StyledText className="text-lg font-bold text-black mb-1">
                  {option.title}
                </StyledText>
                <StyledText className="text-sm text-gray-500">
                  {option.subtitle}
                </StyledText>
              </StyledView>
              
              {/* Checkmark */}
              <StyledView className={`w-12 h-12 rounded-full justify-center items-center ${
                option.completed ? 'bg-[#5CBCBB]' : 'bg-gray-200'
              }`}>
                {option.completed && (
                  <StyledText className="text-white text-xl font-bold">✓</StyledText>
                )}
              </StyledView>
            </StyledView>
          ))}
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default WeAreGettingEverythingReadyScreen; 