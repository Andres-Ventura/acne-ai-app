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

const TakeASelfieScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleTakeSelfie = () => {
    console.log('Take a selfie');
    navigation.navigate('WeAreGettingEverythingReady' as never);
  };

  const handleUploadImage = () => {
    console.log('Upload existing image');
    navigation.navigate('WeAreGettingEverythingReady' as never);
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
            <StyledView className="h-2 bg-yellow-400 rounded-full" style={{ width: '100%' }} />
          </StyledView>
        </StyledView>
      </StyledView>
      
      {/* Main Content */}
      <StyledView className="flex-1 px-6">
        {/* Title and Subtitle */}
        <StyledView className="mb-6">
          <StyledText className="text-3xl font-bold text-black mb-4 text-center">
            {t('features.takeSelfie.title')}
          </StyledText>
          <StyledText className="text-base text-gray-500 text-center">
            {t('features.takeSelfie.subtitle')}
          </StyledText>
        </StyledView>
        
        {/* Camera Preview Area */}
        <StyledView className="flex-1 bg-gray-100 rounded-3xl overflow-hidden mb-6 relative">
          {/* Placeholder for camera view - in real implementation this would be camera component */}
          <StyledView className="flex-1 bg-gray-200 justify-center items-center">
            <StyledView className="w-16 h-16 bg-gray-400 rounded-full justify-center items-center">
              <StyledText className="text-white text-2xl">📷</StyledText>
            </StyledView>
            <StyledText className="text-gray-500 mt-4 text-center">
              Camera Preview
            </StyledText>
          </StyledView>
          
          {/* Alignment Guide Line */}
          <StyledView className="absolute top-1/2 left-0 right-0 h-0.5 bg-white opacity-70" />
        </StyledView>
      </StyledView>
      
      {/* Bottom Buttons */}
      <StyledView className="px-6 pb-8 space-y-4">
        {/* Take a Selfie Button */}
        <StyledTouchableOpacity
          onPress={handleTakeSelfie}
          className="w-full h-16 bg-[#5CBCBB] rounded-2xl justify-center items-center flex-row"
        >
          <StyledText className="text-white font-bold text-lg mr-2">
            {t('features.takeSelfie.selfieButton')}
          </StyledText>
          <StyledText className="text-white text-xl">📷</StyledText>
        </StyledTouchableOpacity>
        
        {/* Upload Existing Image Button */}
        <StyledTouchableOpacity
          onPress={handleUploadImage}
          className="w-full h-16 justify-center items-center"
        >
          <StyledText className="text-[#5CBCBB] font-semibold text-lg">
            {t('features.takeSelfie.existingImageButton')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default TakeASelfieScreen; 