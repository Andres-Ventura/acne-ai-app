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


const WillSendReminderWhenTrialEndsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = () => {

    console.log('Continue to diet');
    navigation.navigate('StartYourThreeDayFreeTrial' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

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

      
      <StyledView className="flex-1 justify-center items-center px-8">
        {/* Header Text */}
        <StyledText className="text-4xl font-bold text-black mb-12 text-center leading-tight">
          {t('trial.trialReminder.title')}
        </StyledText>

        {/* Main Illustration */}
        <StyledView className="mb-16">
          <StyledImage 
            source={require('../../assets/notification.png')}
            className="w-52 h-52"
            resizeMode="contain"
          />
        </StyledView>

        {/* Payment Message */}
        <StyledView className="flex-row items-center mb-4">
          <StyledText className="text-green-600 text-lg font-medium mr-2">
            ✓
          </StyledText>
          <StyledText className="text-black text-base font-semibold">
            {t('trial.trialReminder.noPaymentDue')}
          </StyledText>
        </StyledView>

        {/* Continue Button */}
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-14 bg-[#1EAFAE] rounded-2xl justify-center items-center mb-4"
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
          <StyledText className="text-white font-bold text-base tracking-wider"
          >
            {t('trial.trialReminder.continue')}
          </StyledText>
        </StyledTouchableOpacity>

        {/* Price Note */}
        <StyledText className="text-gray-500 text-sm text-center">
          {t('trial.trialReminder.priceNote')}
        </StyledText>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default WillSendReminderWhenTrialEndsScreen; 