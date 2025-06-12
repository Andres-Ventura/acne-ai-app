import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const AnimatedView = Animated.createAnimatedComponent(View);

const AcneClearerSkinFasterScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  // Animation values for bar heights
  const withoutBarHeight = useRef(new Animated.Value(0)).current;
  const withBarHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations when component mounts
    const withoutBarAnimation = Animated.timing(withoutBarHeight, {
      toValue: 80, // h-20 = 80px
      duration: 1000,
      useNativeDriver: false,
    });

    const withBarAnimation = Animated.timing(withBarHeight, {
      toValue: 160, // h-40 = 160px  
      duration: 1200,
      useNativeDriver: false,
    });

    // Start without bar first, then with bar slightly delayed
    setTimeout(() => {
      withoutBarAnimation.start();
    }, 500);

    setTimeout(() => {
      withBarAnimation.start();
    }, 800);
  }, []);

  const handleContinue = () => {
    // TODO: Navigate to diet screen
    console.log('Continue to diet');
    navigation.navigate('QuestionnaireDiet' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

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
              style={{ width: '60%' }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1 px-6 pt-8">
        {/* Title */}
        <StyledText className="text-3xl font-bold text-black mb-12 leading-tight">
          {t('results.acneClearerSkin.title')}
        </StyledText>

        {/* Comparison Chart Container */}
        <StyledView className="bg-gray-100 rounded-2xl p-6 mb-8">
          {/* Labels Row */}
          <StyledView className="flex-row justify-between mb-6">
            <StyledView className="flex-1 items-center">
              <StyledText className="text-base font-semibold text-gray-800 text-center">
                {t('results.acneClearerSkin.withoutLabel')}
              </StyledText>
            </StyledView>
            <StyledView className="flex-1 items-center">
              <StyledText className="text-base font-semibold text-gray-800 text-center">
                {t('results.acneClearerSkin.withLabel')}
              </StyledText>
            </StyledView>
          </StyledView>

          {/* Comparison Boxes */}
          <StyledView className="flex-row items-end justify-between mb-6">
            {/* Without Acne AI Box - Shorter */}
            <StyledView className="flex-1 mr-4">
              <StyledView style={{ height: 80, justifyContent: 'flex-end' }}>
                <AnimatedView
                  style={{
                    height: withoutBarHeight,
                    backgroundColor: 'white',
                    borderRadius: 16,
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'hidden'
                  }}
                >
                  <StyledText className="text-3xl font-bold text-gray-400">
                    {t('results.acneClearerSkin.withoutValue')}
                  </StyledText>
                </AnimatedView>
              </StyledView>
            </StyledView>

            {/* With Acne AI Box - Taller */}
            <StyledView className="flex-1 ml-4">
              <StyledView style={{ height: 160, justifyContent: 'flex-end' }}>
                <AnimatedView
                  style={{
                    height: withBarHeight,
                    backgroundColor: 'black',
                    borderRadius: 16,
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'hidden'
                  }}
                >
                  <StyledText className="text-4xl font-bold text-white">
                    {t('results.acneClearerSkin.withValue')}
                  </StyledText>
                </AnimatedView>
              </StyledView>
            </StyledView>
          </StyledView>

          {/* Description Text */}
          <StyledText className="text-center text-gray-600 text-base">
            {t('results.acneClearerSkin.description')}
          </StyledText>
        </StyledView>
      </StyledView>

      {/* Spacer to push button to bottom */}
      <StyledView className="flex-1" />

      {/* Continue Button */}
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

export default AcneClearerSkinFasterScreen; 