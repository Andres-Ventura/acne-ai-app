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
import Svg, { Path, Circle, Line, Text as SvgText, Polygon } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

const AcneGreatClearSkinPotentialScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const lineProgress = useRef(new Animated.Value(0)).current;
  const point1Opacity = useRef(new Animated.Value(0)).current;
  const point2Opacity = useRef(new Animated.Value(0)).current;
  const point3Opacity = useRef(new Animated.Value(0)).current;
  const trophyScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animations = Animated.sequence([
      Animated.timing(lineProgress, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
      Animated.timing(point1Opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(point2Opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(point3Opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.spring(trophyScale, {
        toValue: 1,
        useNativeDriver: false,
      }),
    ]);

    setTimeout(() => animations.start(), 500);
  }, []);

  const handleContinue = () => {
    navigation.navigate('WeHonorYourTrust' as never);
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
              style={{ width: `${(10.5 /12) * 100}%` }}
            />
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1 px-6 pt-8">
        <StyledText className="text-3xl font-bold text-black mb-12 leading-tight">
          {t('results.acneGreatPotential.title')}
        </StyledText>

        <StyledView className="mb-8">
          <StyledText className="text-lg font-semibold text-gray-700 mb-6">
            {t('results.acneGreatPotential.chartTitle')}
          </StyledText>

          <StyledView className="h-48 mb-4">
            <Svg height="100%" width="100%" viewBox="0 0 320 150">
              <Line x1="30" y1="110" x2="290" y2="110" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="3,3" />

              <AnimatedPath
                d="M 40 105 Q 120 100 160 85 Q 220 70 280 45 L 280 110 L 40 110 Z"
                fill="#F4E4D6"
                opacity={lineProgress.interpolate({
                  inputRange: [0, 0.3, 1],
                  outputRange: [0, 0.3, 0.7],
                })}
              />

              <AnimatedPath
                d="M 40 105 Q 120 100 160 85 Q 220 70 280 45"
                stroke="#8B5A3C"
                strokeWidth="3"
                fill="none"
                strokeDasharray="300"
                strokeDashoffset={lineProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [300, 0],
                })}
              />

              <AnimatedCircle
                cx="40"
                cy="105"
                r="4"
                fill="#8B5A3C"
                stroke="white"
                strokeWidth="2"
                opacity={point1Opacity}
              />
              <AnimatedCircle
                cx="160"
                cy="85"
                r="4"
                fill="#8B5A3C"
                stroke="white"
                strokeWidth="2"
                opacity={point2Opacity}
              />
              <AnimatedCircle
                cx="280"
                cy="45"
                r="4"
                fill="#8B5A3C"
                stroke="white"
                strokeWidth="2"
                opacity={point3Opacity}
              />

              <Animated.View
                style={{
                  position: 'absolute',
                  left: 265, // Centered on third dot (280 - 15 = 265)
                  top: 5,    // Positioned directly above third dot
                  transform: [{ scale: trophyScale }],
                }}
              >
                <Svg width="30" height="35" viewBox="0 0 30 35">
                  <Path
                    d="M 7 8 L 23 8 Q 24 8 24 9 L 22 18 Q 22 19 21 19 L 9 19 Q 8 19 8 18 L 6 9 Q 6 8 7 8 Z"
                    fill="#F5B041"
                    stroke="#E67E22"
                    strokeWidth="1"
                  />

                  <Path
                    d="M 6 10 Q 3 11 3 13 Q 3 15 6 16"
                    stroke="#E67E22"
                    strokeWidth="2"
                    fill="none"
                  />
                  <Path
                    d="M 24 10 Q 27 11 27 13 Q 27 15 24 16"
                    stroke="#E67E22"
                    strokeWidth="2"
                    fill="none"
                  />

                  <Polygon
                    points="15,10 16.5,13.5 20,13.5 17.25,15.75 18.5,19 15,17 11.5,19 12.75,15.75 10,13.5 13.5,13.5"
                    fill="#F7DC6F"
                    stroke="#F1C40F"
                    strokeWidth="0.5"
                  />

                  <Path
                    d="M 9 19 L 21 19 L 20 23 L 10 23 Z"
                    fill="#E67E22"
                  />

                  <Line x1="15" y1="23" x2="15" y2="27" stroke="#E67E22" strokeWidth="2" />

                  <Path
                    d="M 10 27 L 20 27 Q 21 27 21 28 L 21 30 Q 21 31 20 31 L 10 31 Q 9 31 9 30 L 9 28 Q 9 27 10 27 Z"
                    fill="#E67E22"
                  />
                </Svg>
              </Animated.View>

              <SvgText x="40" y="130" fontSize="12" fill="#666" textAnchor="middle">{t('results.acneGreatPotential.day3')}</SvgText>
              <SvgText x="160" y="130" fontSize="12" fill="#666" textAnchor="middle">{t('results.acneGreatPotential.day7')}</SvgText>
              <SvgText x="280" y="130" fontSize="12" fill="#666" textAnchor="middle">{t('results.acneGreatPotential.day30')}</SvgText>
            </Svg>
          </StyledView>

          <StyledText className="text-center text-gray-600 text-base leading-relaxed">
            {t('results.acneGreatPotential.description')}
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

export default AcneGreatClearSkinPotentialScreen; 