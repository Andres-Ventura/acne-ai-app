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
import Svg, { Circle, Ellipse, Path, Polygon } from 'react-native-svg';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

const WeHonorYourTrustScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const handleContinue = () => {
    navigation.navigate('ConnectToMyFitnessPal' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFBF2C" />
      <StyledView className="flex-row items-center justify-between px-4 py-4">
        <StyledTouchableOpacity onPress={handleBack} className="p-2">
          <StyledText className="text-3xl text-gray-400">{t('common.back')}</StyledText>
        </StyledTouchableOpacity>

        <StyledView className="flex-1 mx-4">
          <StyledView className="h-5 bg-gray-200 rounded-full">
            <StyledView
              className="h-full bg-[#FFBF2C] rounded-full"
              style={{ width: `${(11 /12) * 100}%` }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1 px-6 pt-16">
        {/* Mascot Character */}
        <StyledView className="items-center mb-16">
          <Image
            source={require('../../assets/main-character.png')}
            style={{ width: 120, height: 140 }}
            resizeMode="contain"
          />
        </StyledView>

        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-4 text-center">
          {t('features.weHonorTrust.title')}
        </StyledText>

        {/* Subtitle */}
        <StyledText className="text-lg text-gray-600 text-center mb-12">
          {t('features.weHonorTrust.subtitle')}
        </StyledText>

        {/* Privacy Card */}
        <StyledView className="bg-white rounded-2xl p-4 border-2 border-gray-300">
          <StyledView className="items-center">
            <Svg width="40" height="40" viewBox="0 0 40 40">
              <Path
                d="M 10 18 L 30 18 Q 32 18 32 20 L 32 32 Q 32 34 30 34 L 10 34 Q 8 34 8 32 L 8 20 Q 8 18 10 18 Z"
                fill="#F1C40F"
                stroke="#E67E22"
                strokeWidth="1"
              />
              <Path
                d="M 15 18 L 15 12 Q 15 8 20 8 Q 25 8 25 12 L 25 18"
                stroke="#E67E22"
                strokeWidth="3"
                fill="none"
              />
              <Circle cx="20" cy="26" r="2" fill="#E67E22" />
            </Svg>
          </StyledView>
          <StyledText className="text-center font-semibold text-gray-800 text-lg">
            {t('features.weHonorTrust.privacyTitle')}
          </StyledText>

          <StyledText className="text-center w-[80%] mx-auto text-gray-500 text-md leading-relaxed">
            {t('features.weHonorTrust.privacyDescription')}
          </StyledText>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1" />

      <StyledView className="px-6 pb-6 pt-4 bg-white border-t border-[#E5E5E5] w-full">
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

export default WeHonorYourTrustScreen; 