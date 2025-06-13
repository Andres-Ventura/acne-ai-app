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

// Camera Icon Component
const CameraIcon: React.FC = () => (
  <StyledView className="w-20 h-20 bg-[#5CBCBB] rounded-full justify-center items-center mb-12">
    <StyledView className="relative">
      {/* Camera body */}
      <StyledView className="w-8 h-6 border-2 border-white rounded-sm" />
      {/* Lens */}
      <StyledView className="absolute top-1 left-2 w-4 h-4 border border-white rounded-full" />
      {/* Corner brackets */}
      <StyledText className="absolute -top-2 -left-2 text-white text-lg font-light">⌜</StyledText>
      <StyledText className="absolute -top-2 -right-2 text-white text-lg font-light">⌝</StyledText>
      <StyledText className="absolute -bottom-2 -left-2 text-white text-lg font-light">⌞</StyledText>
      <StyledText className="absolute -bottom-2 -right-2 text-white text-lg font-light">⌟</StyledText>
    </StyledView>
  </StyledView>
);

const SkinAnalysisScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleTakeSelfie = () => {
    console.log('Take a selfie');
    navigation.navigate('TakeASelfie' as never);
  };

  const handleUploadImage = () => {
    console.log('Upload existing image');
    navigation.navigate('TakeASelfie' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header with Progress Bar and Back Button */}
      <StyledView className="flex-row items-center justify-between px-4 py-4">
        <StyledTouchableOpacity onPress={handleBack} className="p-2">
          <StyledText className="text-3xl text-gray-400">{t('common.back')}</StyledText>
        </StyledTouchableOpacity>

        <StyledView className="flex-1 mx-4">
          <StyledView className="h-5 bg-gray-200 rounded-full">
            <StyledView
              className="h-full bg-[#FFBF2C] rounded-full"
              style={{ width: `${(11.5 /12) * 100}%` }}
            />
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Main Content */}
      <StyledView className="flex-1 justify-center items-center px-6">
        {/* Character with Phone */}
        <StyledView className="mb-8">
          <StyledImage 
            source={require('../../assets/main-character-with-phone.png')}
            className="w-32 h-32"
            resizeMode="contain"
          />
        </StyledView>
        
        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-4 text-center">
          {t('features.skinAnalysis.title')}
        </StyledText>
        
        {/* Subtitle */}
        <StyledText className="text-base text-gray-500 text-center mb-12 px-4">
          {t('features.skinAnalysis.subtitle')}
        </StyledText>
        
        {/* Camera Icon */}
        <CameraIcon />
      </StyledView>
      
      {/* Bottom Buttons */}
      <StyledView className="px-6 pb-8 space-y-4">
        {/* Take a Selfie Button */}
        <StyledTouchableOpacity
          onPress={handleTakeSelfie}
          className="w-full h-14 rounded-[14px] justify-center items-center bg-[#1EAFAE]"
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
          <StyledText className="text-white font-bold text-lg flex-row items-center">
            {t('features.skinAnalysis.selfieButton')}
          </StyledText>
        </StyledTouchableOpacity>
        
        {/* Upload Existing Image Button */}
        <StyledTouchableOpacity
          onPress={handleUploadImage}
          className="w-full h-16 justify-center items-center"
        >
          <StyledText className="text-[#5CBCBB] font-semibold text-lg">
            {t('features.skinAnalysis.existingImageButton')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default SkinAnalysisScreen; 