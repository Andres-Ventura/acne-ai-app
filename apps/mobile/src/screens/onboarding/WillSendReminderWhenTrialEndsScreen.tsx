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

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);


const WillSendReminderWhenTrialEndsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = () => {

    console.log('Continue to diet');
        navigation.navigate('StartYourThreeDayFreeTrial' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFBF2C" />
      
      <StyledView className="flex-1 justify-center items-center px-6">
        <StyledText className="text-2xl font-bold text-gray-800 mb-4 text-center">
          {t('trial.trialReminder.title')}
        </StyledText>
        <StyledText className="text-base text-gray-600 text-center mb-8">
          {t('trial.trialReminder.subtitle')}
        </StyledText>
        
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-14 bg-[#1EAFAE] rounded-[14px] justify-center items-center"
          style={{
            borderBottomWidth: 4,
            borderBottomColor: '#1D8887',
          }}
        >
          <StyledText className="text-white font-bold text-[15px]">
            CONTINUE
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default WillSendReminderWhenTrialEndsScreen; 