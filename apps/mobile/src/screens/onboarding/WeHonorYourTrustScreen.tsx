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
    // TODO: Navigate to diet screen
    console.log('Continue to diet');
    navigation.navigate('ConnectToMyFitnessPal' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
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
        <StyledView className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
          <StyledView className="items-center mb-4">
            {/* Lock Icon */}
            <Svg width="40" height="40" viewBox="0 0 40 40">
              {/* Lock body */}
              <Path
                d="M 10 18 L 30 18 Q 32 18 32 20 L 32 32 Q 32 34 30 34 L 10 34 Q 8 34 8 32 L 8 20 Q 8 18 10 18 Z"
                fill="#F1C40F"
                stroke="#E67E22"
                strokeWidth="1"
              />
              {/* Lock shackle */}
              <Path
                d="M 15 18 L 15 12 Q 15 8 20 8 Q 25 8 25 12 L 25 18"
                stroke="#E67E22"
                strokeWidth="3"
                fill="none"
              />
              {/* Lock keyhole */}
              <Circle cx="20" cy="26" r="2" fill="#E67E22" />
            </Svg>
          </StyledView>
          
          <StyledText className="text-center font-semibold text-gray-800 text-lg mb-2">
            {t('features.weHonorTrust.privacyTitle')}
          </StyledText>
          
          <StyledText className="text-center text-gray-600 text-sm leading-relaxed">
            {t('features.weHonorTrust.privacyDescription')}
          </StyledText>
        </StyledView>
        
        {/* Spacer */}
        <StyledView className="flex-1" />
        
        {/* Continue Button */}
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-16 bg-[#5DADA8] rounded-xl justify-center items-center mb-8"
        >
          <StyledText className="text-white font-bold text-lg">
            {t('common.continue')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default WeHonorYourTrustScreen; 