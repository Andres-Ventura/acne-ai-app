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
import { saveOnboardingResponse } from '@/lib/tempStorage';
import { requestHealthPermissions } from '@/lib/health';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);

const ConnectToMyFitnessPalScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = async () => {
    await requestHealthPermissions();
    await saveOnboardingResponse('myfitnesspal', true);
    navigation.navigate('GiveUsARating' as never);
  };

  const handleNotNow = async () => {
    await saveOnboardingResponse('myfitnesspal', false);
    navigation.navigate('GiveUsARating' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Main Character at top */}
      <StyledView className="items-center pt-16 pb-8">
        <StyledImage 
          source={require('../../assets/main-character.png')}
          className="w-24 h-24"
          resizeMode="contain"
        />
      </StyledView>

      {/* MyFitnessPal Icon */}
      <StyledView className="items-center mb-8">
        <StyledImage 
          source={require('../../assets/onboarding/connect-to-fitnesspal/myfitnesspal.jpg')}
          className="w-16 h-16 rounded-xl"
          resizeMode="cover"
        />
      </StyledView>
      
      <StyledView className="flex-1 justify-center items-center px-6">
        <StyledText className="text-2xl font-bold text-gray-800 mb-4 text-center">
          {t('features.connectMyFitnessPal.title')}
        </StyledText>
        <StyledText className="text-base text-gray-600 text-center mb-12 leading-6">
          {t('features.connectMyFitnessPal.subtitle')}
        </StyledText>
      </StyledView>

      {/* Bottom section with buttons */}
      <StyledView className="px-6 pb-8">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-14 bg-[#1EAFAE] rounded-[14px] justify-center items-center mb-4"
          style={{
            borderBottomWidth: 4,
            borderBottomColor: '#1D8887',
          }}
        >
          <StyledText className="text-white font-bold text-[15px]">
            {t('features.connectMyFitnessPal.button')}
          </StyledText>
        </StyledTouchableOpacity>

        <StyledTouchableOpacity
          onPress={handleNotNow}
          className="items-center py-3"
        >
          <StyledText className="text-[#1EAFAE] font-semibold text-[15px]">
            {t('features.connectMyFitnessPal.notNow')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default ConnectToMyFitnessPalScreen; 