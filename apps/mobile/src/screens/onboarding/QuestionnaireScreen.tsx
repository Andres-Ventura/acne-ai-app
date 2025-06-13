import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { saveOnboardingResponse } from '../../lib/tempStorage';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);
const StyledImage = styled(Image);

interface Option {
  image?: any;
  text: string;
}

interface QuestionnaireScreenProps {
  progress: number;
  question: string;
  options: Option[];
  onContinue: (selectedOption: string) => void;
  responseKey: string;
  characterImage?: any;
}

const QuestionnaireScreen: React.FC<QuestionnaireScreenProps> = ({
  progress,
  question,
  options,
  onContinue,
  responseKey,
  characterImage = require('../../assets/main-character.png')
}) => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!selectedOption) return;

    // Persist answer for later account creation
    await saveOnboardingResponse(responseKey, selectedOption);

    // Proceed with original handler (navigation etc.)
    onContinue(selectedOption);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const progressPercentage = Math.round(progress * 100);

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFBF2C" />

      {/* Header with back arrow and progress */}
      <StyledView className="flex-row items-center justify-between px-4 py-4">
        <StyledTouchableOpacity onPress={handleBack} className="p-2">
          <StyledText className="text-3xl text-gray-400">{t('common.back')}</StyledText>
        </StyledTouchableOpacity>

        {/* Progress Bar */}
        <StyledView className="flex-1 mx-4">
          <StyledView className="h-5 bg-gray-200 rounded-full">
            <StyledView
              className="h-full bg-[#FFBF2C] rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledScrollView className="flex-1 px-6">

        {/* Character Section */}
        <StyledView className="flex-row items-center mb-8 mt-4 px-4">
          {/* Character Avatar */}
          <StyledView className="mr-4">
            <StyledImage
              source={characterImage}
              className="w-[149px] h-[149px]"
              resizeMode="contain"
            />
          </StyledView>

          {/* Speech Bubble */}
          <StyledView className="flex-1 top-[-30] p-4 bg-white rounded-2xl relative border-2 border-gray-200">
            <StyledText className="text-base font-medium text-gray-800 text-center">
              {question}
            </StyledText>
            {/* Speech bubble tail pointing left */}
            <StyledView
              className="absolute left-[-18px] top-[36.5] transform -translate-y-1/3"
              style={{
                width: 0,
                height: 0,
                borderTopWidth: 13,
                borderBottomWidth: 13,
                borderRightWidth: 17,
                borderLeftWidth: 0,
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent',
                borderRightColor: '#e5e7eb',
                borderLeftColor: 'transparent',
              }}
            />
            {/* White fill triangle */}
            <StyledView
              className="absolute left-[-15px] top-1/3 transform -translate-y-1/3"
              style={{
                width: 0,
                height: 0,
                borderTopWidth: 12,
                borderBottomWidth: 12,
                borderRightWidth: 15,
                borderLeftWidth: 0,
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent',
                borderRightColor: 'white',
                borderLeftColor: 'transparent',
              }}
            />
          </StyledView>
        </StyledView>

        {/* Multiple Choice Options */}
        <StyledView className="space-y-4 mb-8">
          {options.map((option: Option, index: number) => (
            <StyledTouchableOpacity
              key={index}
              onPress={() => setSelectedOption(option.text)}
              className={`w-full h-14 px-4 rounded-xl border ${option.image ? 'flex-row items-center justify-start' : 'flex items-center justify-center'} ${selectedOption === option.text
                ? 'bg-[#E0F4FF] border-[#66CCFF] border-2'
                : 'bg-white border-2 border-gray-200'
                }`}
            >
              <StyledText className={`text-base font-bold ${option.image ? 'flex-1 text-center' : 'text-center'} ${selectedOption === option.text
                ? 'text-[#1C90F3]'
                : 'text-gray-700'
                }`}>
                {option.text}
              </StyledText>
            </StyledTouchableOpacity>
          ))}
        </StyledView>

      </StyledScrollView>

      {/* Fixed Continue Button at bottom */}
      <StyledView className="px-6 pb-6 pt-4 bg-white border-t border-[#E5E5E5]">
        <StyledTouchableOpacity
          onPress={handleContinue}
          disabled={!selectedOption}
          className={`w-full h-14 rounded-[14px] justify-center items-center ${selectedOption ? 'bg-[#1EAFAE]' : 'bg-gray-300'
            }`}
          style={{
            borderBottomWidth: 4,
            borderBottomColor: selectedOption ? '#1D8887' : '#9CA3AF',
            shadowColor: 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0,
            shadowRadius: 0,
            elevation: 0,
          }}
        >
          <StyledText className={`font-bold text-[15px] ${selectedOption ? 'text-white' : 'text-gray-500'
            }`}>
            {t('common.continue')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      

    </StyledSafeAreaView>
  );
};

export default QuestionnaireScreen;