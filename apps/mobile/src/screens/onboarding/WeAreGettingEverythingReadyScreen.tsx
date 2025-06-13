import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  ScrollView,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';

interface Option {
  title: string,
  subtitle: string,
  completed: boolean
}

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);
const StyledTouchableOpacity = styled(TouchableOpacity);

const WeAreGettingEverythingReadyScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const steps = [
    t('features.gettingReady.progress.customizingAcneAI'),
    t('features.gettingReady.progress.findingTheBestProducts'),
    t('features.gettingReady.progress.creatingRoutine'),
    t('features.gettingReady.progress.ready')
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

  const handleContinue = () => {
    if (currentStep >= 4) {
      navigation.navigate('WeWantYouToTryAcneAIForFree' as never);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 4) {
          const newStep = prev + 1;
          // Animate progress bar with smooth transition
          Animated.timing(progressAnim, {
            toValue: (newStep / 4) * 100,
            duration: 800,
            useNativeDriver: false,
          }).start();
          return newStep;
        } else {
          // Navigate to next screen after completion
          return prev;
        }
      });
    }, 1500); // Progress every 1.5 seconds

    return () => clearInterval(interval);
  }, [navigation, progressAnim]);

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <StyledView className="flex-1 px-6 pt-4">
        <StyledScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingBottom: 20
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Section */}
          <StyledView className="w-full items-center">
            {/* Character Mascot */}
            <StyledView className="mb-4">
              <StyledImage
                source={require('../../assets/main-character.png')}
                className="w-20 h-20"
                resizeMode="contain"
              />
            </StyledView>

            {/* Title */}
            <StyledText className="text-2xl font-bold text-black mb-8 text-center">
              {t('features.gettingReady.title')}
            </StyledText>

            {/* Progress Bar */}
            <StyledView className="w-full h-3 bg-gray-200 rounded-full mb-6 overflow-hidden">
              <Animated.View
                style={{
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                  height: '100%',
                }}
              >
                <LinearGradient
                  colors={['#00F0D0', '#8A5CF6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 6
                  }}
                />
              </Animated.View>
            </StyledView>

            {/* Current Step Text */}
            <StyledText className="text-base font-semibold text-gray-700 mb-8 text-center">
              {currentStep < steps.length ? steps[currentStep] : steps[steps.length - 1]}
            </StyledText>
          </StyledView>

          {/* Feature Cards */}
          <StyledView className="w-full">
            {options.map((option: Option, index: number) => (
              <StyledView
                key={index}
                className="w-full bg-white rounded-xl p-3 border border-gray-200 flex-row items-center mb-3"
              >
                <StyledView className="flex-1 mr-3">
                  <StyledText className="text-base font-bold text-black mb-1">
                    {option.title}
                  </StyledText>
                  <StyledText className="text-xs text-gray-500 leading-4">
                    {option.subtitle}
                  </StyledText>
                </StyledView>

                {/* Checkmark */}
                <StyledView className={`w-10 h-10 rounded-full justify-center items-center ${option.completed ? 'bg-[#5CBCBB]' : 'bg-gray-200'
                  }`}>
                  {option.completed && (
                    <StyledText className="text-white text-lg font-bold">✓</StyledText>
                  )}
                </StyledView>
              </StyledView>
            ))}
          </StyledView>
        </StyledScrollView>
      </StyledView>

      {/* Fixed Continue Button */}
      <StyledView className="px-6 pb-6 pt-4 bg-white border-t border-[#E5E5E5]">
        <StyledTouchableOpacity
          onPress={handleContinue}
          disabled={currentStep < 4}
          className={`w-full h-14 rounded-[14px] justify-center items-center ${currentStep < 4 ? 'bg-gray-400' : 'bg-[#1EAFAE]'}`}
          style={{
            borderBottomWidth: 4,
            borderBottomColor: currentStep < 4 ? '#9CA3AF' : '#1D8887',
            shadowColor: 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0,
            shadowRadius: 0,
            elevation: 0,
          }}
        >
          <StyledText className={`font-bold text-[15px] text-white`}>
            {t('common.continue')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default WeAreGettingEverythingReadyScreen; 