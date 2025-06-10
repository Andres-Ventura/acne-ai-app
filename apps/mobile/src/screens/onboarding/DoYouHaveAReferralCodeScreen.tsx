import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledTextInput = styled(TextInput);

const DoYouHaveAReferralCodeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [referralCode, setReferralCode] = useState('');

  const handleContinue = () => {
    console.log('Continue with referral code:', referralCode);
    navigation.navigate('SkinAnalysis' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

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
          
          {/* Progress Bar */}
          <StyledView className="flex-1 h-2 bg-gray-200 rounded-full">
            <StyledView className="h-2 bg-yellow-400 rounded-full" style={{ width: '85%' }} />
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Main Content */}
      <StyledView className="flex-1 px-6">
        {/* Title and Subtitle */}
        <StyledView className="mb-12">
          <StyledText className="text-3xl font-bold text-black mb-4">
            {t('features.referralCode.title')}
          </StyledText>
          <StyledText className="text-base text-gray-500">
            {t('features.referralCode.subtitle')}
          </StyledText>
        </StyledView>
        
        {/* Referral Code Input */}
        <StyledView className="mb-8">
          <StyledTextInput
            value={referralCode}
            onChangeText={setReferralCode}
            placeholder={t('features.referralCode.referralCode')}
            className="w-full h-16 bg-white border-2 border-gray-300 rounded-2xl px-6 text-base text-gray-700"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="characters"
            autoCorrect={false}
          />
        </StyledView>
      </StyledView>
      
      {/* Bottom Continue Button */}
      <StyledView className="px-6 pb-8">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-16 bg-[#5CBCBB] rounded-2xl justify-center items-center"
        >
          <StyledText className="text-white font-bold text-lg">
            {t('features.referralCode.button')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default DoYouHaveAReferralCodeScreen; 