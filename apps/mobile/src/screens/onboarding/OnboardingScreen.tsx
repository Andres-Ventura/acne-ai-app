import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../../components/LanguageSelector';
import { Image } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);
 

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleGetStarted = () => {
    navigation.navigate('QuestionnaireGender' as never);
  };

  const handleSignIn = () => {
    navigation.navigate('SignIntoYourAccount' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header with Logo and Language Selector */}
      <StyledView className="flex-row justify-between items-center px-4 py-3">
        {/* Centered Logo */}
        <StyledView className="flex-1 flex-row justify-center items-center">
          <StyledImage 
            source={require('../../assets/logo.png')} 
            className="w-[149px] h-[44px]" 
            resizeMode="contain"
          />
        </StyledView>

        {/* Language Selector positioned absolutely to the right */}
        <StyledView className="absolute right-4">
          <LanguageSelector />
        </StyledView>
      </StyledView>

      {/* Main Content */}
      <StyledView className="flex-1 justify-center items-center px-6">

        {/* Character Illustration */}
        <StyledView className="mb-8 w-80 h-64 justify-center items-center">
        <StyledImage 
            source={require('../../assets/onboard-logo.png')} 
            className="w-full h-full rounded-2xl" 
            resizeMode="contain"
          />
        </StyledView>

        {/* Welcome Text */}
        <StyledView className="mb-12">
          <StyledText className="text-[32px] font-bold inter-bold text-center text-neutral-dark-gray leading-10 mb-1">
            {t('onboarding.welcomeText1')}
          </StyledText>
          <StyledText className="text-[32px] font-bold inter-bold text-center text-neutral-dark-gray leading-10 mb-1">
            {t('onboarding.welcomeText2')}
          </StyledText>
          <StyledText className="text-[32px] font-bold inter-bold text-center text-neutral-dark-gray leading-10">
            {t('onboarding.welcomeText3')}
          </StyledText>
        </StyledView>

        {/* Action Buttons */}
        <StyledView className="w-full max-w-sm space-y-4">
        {/* Get Started Button with bottom border */}
          <StyledTouchableOpacity
            onPress={handleGetStarted}
            className="w-full h-14 bg-[#1EAFAE] rounded-[14px] justify-center items-center"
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
            <StyledText className="text-white font-bold text-[15px]">
              {t('onboarding.getStarted')}
            </StyledText>
          </StyledTouchableOpacity>

          {/* Sign In Button with thicker border */}
          <StyledTouchableOpacity
            onPress={handleSignIn}
            className="w-full h-14 bg-white rounded-[14px] justify-center items-center active:scale-98"
            style={{
              borderWidth: 2,
              borderColor: '#E5E5E5',
            }}
          >
            <StyledText className="text-[#1EAFAE] font-bold inter-bold text-[15px]">
              {t('onboarding.signIn')}
            </StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default OnboardingScreen;