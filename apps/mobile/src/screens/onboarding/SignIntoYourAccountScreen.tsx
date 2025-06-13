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

const SignIntoYourAccountScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleAppleSignIn = async () => {
    try {
      // TODO: integrate Apple sign-in flow
      navigation.navigate('Dashboard' as never);
    } catch (error) {
      console.log('Apple sign-in error', error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      // TODO: integrate Google sign-in flow
      navigation.navigate('Dashboard' as never);
    } catch (error) {
      console.log('Google sign-in error', error);
    }
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {/* Top bar and back arrow */}
      <StyledView className="flex-row items-center justify-between px-4 py-4">
        <StyledTouchableOpacity onPress={handleBack} className="p-2">
          <StyledText className="text-3xl text-gray-400">{t('common.back')}</StyledText>
        </StyledTouchableOpacity>

        <StyledView className="flex-1 mx-4">
          <StyledView className="h-5 bg-gray-200 rounded-full">
            {/* Full progress bar since we are on sign-in page */}
            <StyledView
              className="h-full bg-[#FFBF2C] rounded-full"
              style={{ width: '100%' }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      {/* Title */}
      <StyledView className="px-6 mt-4">
        <StyledText className="text-3xl font-bold text-black">Sign into your account</StyledText>
      </StyledView>

      {/* Sign-in buttons */}
      <StyledView className="flex-1 items-center justify-center w-full">
        {/* Apple Sign In */}
        <StyledTouchableOpacity
          onPress={handleAppleSignIn}
          className="w-11/12 max-w-md h-14 bg-black rounded-full flex-row items-center justify-center mb-4"
          activeOpacity={0.9}
        >
          <Image source={require('../../assets/apple-logo.png')} style={{ width: 22, height: 22, marginRight: 12, resizeMode: 'contain' }} />
          <StyledText className="text-white text-lg font-semibold">Sign in with Apple</StyledText>
        </StyledTouchableOpacity>

        {/* Google Sign In */}
        <StyledTouchableOpacity
          onPress={handleGoogleSignIn}
          className="w-11/12 max-w-md h-14 bg-white border border-black rounded-full flex-row items-center justify-center"
          activeOpacity={0.9}
        >
          <Image source={require('../../assets/onboarding/socials/google.png')} style={{ width: 25, height: 25, marginRight: 12, marginLeft: 10, resizeMode: 'contain', marginTop: 1 }} />
          <StyledText className="text-black text-lg font-semibold">Sign in with Google</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default SignIntoYourAccountScreen; 