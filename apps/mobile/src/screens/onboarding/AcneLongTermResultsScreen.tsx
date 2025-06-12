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
import Svg, { Path, Line, Text as SvgText } from 'react-native-svg';

const AnimatedSvgPath = Animated.createAnimatedComponent(Path);
const AnimatedSvgLine = Animated.createAnimatedComponent(Line);

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

const AcneLongTermResultsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const redLineProgress = useRef(new Animated.Value(0)).current;
  const tealLineProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const redLineAnimation = Animated.timing(redLineProgress, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    });

    const tealLineAnimation = Animated.timing(tealLineProgress, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    });

    setTimeout(() => {
      redLineAnimation.start();
    }, 500);

    setTimeout(() => {
      tealLineAnimation.start();
    }, 1000);
  }, []);

  const handleContinue = () => {
    console.log('Continue to skin concerns');
    navigation.navigate('QuestionnaireSkinConcerns' as never);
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
              style={{ width: `41.67%` }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1 px-6 pt-8">

        <StyledText className="text-3xl font-bold text-black mb-12 leading-tight">
          {t('results.acneLongTerm.title')}
        </StyledText>


        <StyledView className="mb-8">

          <StyledView className="h-48 mb-4">
            <Svg height="100%" width="100%" viewBox="0 0 300 120">
              <Line x1="20" y1="60" x2="280" y2="60" stroke="#E0E0E0" strokeWidth="1" />

              <AnimatedSvgPath
                d="M 20 45 Q 50 20 80 45 Q 110 70 140 45 Q 170 20 200 45 Q 230 70 260 45 Q 280 25 290 35"
                stroke="#FF6B6B"
                strokeWidth="3"
                fill="none"
                strokeDasharray="400"
                strokeDashoffset={redLineProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [400, 0],
                })}
              />

              <AnimatedSvgLine
                x1="20"
                y1="45"
                x2="280"
                y2="45"
                stroke="#1EAFAE"
                strokeWidth="3"
                strokeDasharray="260"
                strokeDashoffset={tealLineProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [260, 0],
                })}
              />

              <SvgText x="20" y="105" fontSize="12" fill="#666">{t('results.acneLongTerm.month1')} 1</SvgText>
              <SvgText x="240" y="105" fontSize="12" fill="#666">{t('results.acneLongTerm.month1')} 6</SvgText>

              <SvgText x="200" y="20" fontSize="11" fill="#FF6B6B">{t('results.acneLongTerm.chartInconsistent')}</SvgText>
              <SvgText x="200" y="32" fontSize="11" fill="#FF6B6B">{t('results.acneLongTerm.chartResults')}</SvgText>

            </Svg>
          </StyledView>

          <StyledView className="bg-[#1EAFAE] px-3 py-1 rounded self-start mb-2">
            <StyledText className="text-white font-bold text-sm">
              Acne AI
            </StyledText>
          </StyledView>
          <StyledText className="text-gray-600 text-sm mb-6">
            {t('results.acneLongTerm.results')}
          </StyledText>
        </StyledView>

        <StyledText className="text-gray-400 text-base mb-8 text-center">
          {t('results.acneLongTerm.chartSubtitle')}
        </StyledText>
      </StyledView>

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

export default AcneLongTermResultsScreen;