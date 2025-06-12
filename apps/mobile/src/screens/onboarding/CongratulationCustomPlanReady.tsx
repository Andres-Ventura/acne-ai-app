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
    navigation.navigate('WeWantYouToTryAcneAIForFree' as never);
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
      
      <StyledView className="absolute top-[80px] left-6 z-10">
        <StyledTouchableOpacity onPress={() => navigation.goBack()}>
          <StyledText className="text-gray-400 text-2xl">←</StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      {/* Restore Button */}
      <StyledView className="absolute top-[80px] right-6 z-10">
        <StyledText className="text-gray-400 text-sm">
          {t('trial.tryFree.restore')}
        </StyledText>
      </StyledView>
      
      {/* Main Content */}
      <StyledView className="flex-1 px-6 mt-20">
        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-6 text-center">
          {t('features.planReady.title')}
        </StyledText>
        
        {/* Results Timeline */}
        <StyledView className="items-center mb-6">
          <StyledText className="text-lg text-gray-700 mb-3">
            {t('features.planReady.subtitle')}
          </StyledText>
          <StyledView className="bg-white border-2 border-gray-300 rounded-full px-5 py-2">
            <StyledText className="text-base font-semibold text-black">
              2 {t('features.planReady.weeks')}
            </StyledText>
          </StyledView>
        </StyledView>
        
        {/* Feature Cards Grid */}
        <StyledView className="flex-1 justify-center">
          <StyledView className="flex-row space-x-2 mb-3">
            {/* Products Card */}
            <StyledView className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-200 items-center justify-center min-h-[100px]">
              <StyledText className="text-base font-semibold text-black mb-2">
                {featureCards[0].title}
              </StyledText>
              <StyledImage 
                source={featureCards[0].icon}
                className="w-12 h-12"
                resizeMode="contain"
              />
            </StyledView>
            
            {/* Routine Card */}
            <StyledView className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-200 items-center justify-center min-h-[100px]">
              <StyledText className="text-base font-semibold text-black mb-2">
                {featureCards[1].title}
              </StyledText>
              <StyledImage 
                source={featureCards[1].icon}
                className="w-12 h-12"
                resizeMode="contain"
              />
            </StyledView>
          </StyledView>
          
          <StyledView className="flex-row space-x-2">
            {/* Skin Health Card */}
            <StyledView className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-200 items-center justify-center min-h-[100px]">
              <StyledText className="text-base font-semibold text-black mb-2">
                {featureCards[2].title}
              </StyledText>
              <StyledImage 
                source={featureCards[2].icon}
                className="w-12 h-12"
                resizeMode="contain"
              />
            </StyledView>
            
            {/* Predictions Card */}
            <StyledView className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-200 items-center justify-center min-h-[100px]">
              <StyledText className="text-base font-semibold text-black mb-2">
                {featureCards[3].title}
              </StyledText>
              <StyledImage 
                source={featureCards[3].icon}
                className="w-12 h-12"
                resizeMode="contain"
              />
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Bottom Continue Button */}
      <StyledView className="px-6 pb-6 pt-4 bg-white border-t border-[#E5E5E5]">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className={`w-full h-14 rounded-[14px] justify-center items-center bg-[#1EAFAE]`}
          style={{
            borderBottomWidth: 4,
            borderBottomColor: '#1D8887',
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

export default CongratulationCustomPlanReadyScreen; 