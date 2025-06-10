import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);

const CongratulationCustomPlanReadyScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = () => {
    console.log('Continue to trial');
    navigation.navigate('WeWantYouToTryAcenAIForFree' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const featureCards = [
    {
      title: 'Products',
      icon: require('../../assets/onboarding/custom-plan/products.png')
    },
    {
      title: 'Routine',
      icon: require('../../assets/onboarding/custom-plan/routine.png')
    },
    {
      title: 'Skin Health',
      icon: require('../../assets/onboarding/custom-plan/skin-health.png')
    },
    {
      title: 'Predictions',
      icon: require('../../assets/onboarding/custom-plan/predictions.png')
    }
  ];

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header with Progress Bar and Back Button */}
      <StyledView className="px-6 pt-4 pb-6">
        <StyledView className="flex-row items-center mb-4">
          <StyledTouchableOpacity 
            onPress={handleBack}
            className="mr-4 p-2"
          >
            <StyledText className="text-gray-500 text-2xl">←</StyledText>
          </StyledTouchableOpacity>
          
          {/* Progress Bar - Complete */}
          <StyledView className="flex-1 h-2 bg-gray-200 rounded-full">
            <StyledView className="h-2 bg-yellow-400 rounded-full w-full" />
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Main Content */}
      <StyledView className="flex-1 px-6">
        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-6 text-center">
          {t('features.planReady.title')}
        </StyledText>
        
        {/* Results Timeline */}
        <StyledView className="items-center mb-12">
          <StyledText className="text-lg text-gray-700 mb-3">
            {t('features.planReady.subtitle')}
          </StyledText>
          <StyledView className="bg-white border-2 border-gray-300 rounded-full px-6"
>
            <StyledText className="text-lg font-bold text-black">
              2 {t('features.planReady.weeks')}
            </StyledText>
          </StyledView>
        </StyledView>
        
        {/* Feature Cards Grid */}
        <StyledView className="flex-1 mb-4">
          <StyledView className="flex-row space-x-3 mb-4">
            {/* Products Card */}
            <StyledView className="flex-1 bg-white rounded-3xl p-6 border-2 border-gray-200 items-center justify-center">
              <StyledText className="text-lg font-bold text-black mb-4">
                {featureCards[0].title}
              </StyledText>
              <StyledImage 
                source={featureCards[0].icon}
                className="w-16 h-16"
                resizeMode="contain"
              />
            </StyledView>
            
            {/* Routine Card */}
            <StyledView className="flex-1 bg-white rounded-3xl p-6 border-2 border-gray-200 items-center justify-center">
              <StyledText className="text-lg font-bold text-black mb-4">
                {featureCards[1].title}
              </StyledText>
              <StyledImage 
                source={featureCards[1].icon}
                className="w-16 h-16"
                resizeMode="contain"
              />
            </StyledView>
          </StyledView>
          
          <StyledView className="flex-row space-x-3">
            {/* Skin Health Card */}
            <StyledView className="flex-1 bg-white rounded-3xl p-6 border-2 border-gray-200 items-center justify-center">
              <StyledText className="text-lg font-bold text-black mb-4">
                {featureCards[2].title}
              </StyledText>
              <StyledImage 
                source={featureCards[2].icon}
                className="w-16 h-16"
                resizeMode="contain"
              />
            </StyledView>
            
            {/* Predictions Card */}
            <StyledView className="flex-1 bg-white rounded-3xl p-6 border-2 border-gray-200 items-center justify-center">
              <StyledText className="text-lg font-bold text-black mb-4">
                {featureCards[3].title}
              </StyledText>
              <StyledImage 
                source={featureCards[3].icon}
                className="w-16 h-16"
                resizeMode="contain"
              />
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Bottom Continue Button */}
      <StyledView className="px-6 pb-8">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-16 bg-[#5CBCBB] rounded-2xl justify-center items-center"
        >
          <StyledText className="text-white font-bold text-lg">
            {t('features.planReady.continue')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default CongratulationCustomPlanReadyScreen; 