import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Easing,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled (TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

// Prize options (can be localized later)
const defaultPrizes: Prize[] = [
  { label: '80% OFF', icon: '💰', color: '#4FD1C7', textColor: 'white' },
];

interface Prize {
  label: string;
  icon: string;
  color: string;
  textColor: string;
}

// Animated Prize Box (revamped to be card-like and optimized for multiple instances)
const PrizeBox: React.FC<{ disabled?: boolean; onReveal: (prize: Prize) => void }> = ({ disabled, onReveal }) => {
  const [opened, setOpened] = useState(false);
  const [prize] = useState<Prize>(() => defaultPrizes[Math.floor(Math.random() * defaultPrizes.length)]);

  const frontOpacity = useRef(new Animated.Value(1)).current;
  const backOpacity = useRef(new Animated.Value(0)).current;

  const openBox = () => {
    if (opened || disabled) return;
    setOpened(true);

    // simple cross-fade with a pop scale
    Animated.sequence([
      Animated.timing(frontOpacity, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(backOpacity, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => onReveal(prize));
  };

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={openBox} disabled={opened || disabled}>
      {/* Closed ‑ front side */}
      <Animated.View
        style={{
          width: 110,
          height: 140,
          borderRadius: 16,
          backgroundColor: '#FFDE55',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 6,
          opacity: frontOpacity,
        }}
      >
        <Text style={{ fontSize: 46 }}>🎁</Text>
      </Animated.View>

      {/* Revealed prize ‑ back side */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 16,
          backgroundColor: prize.color,
          justifyContent: 'center',
          alignItems: 'center',
          opacity: backOpacity,
        }}
      >
        <Text style={{ fontSize: 48 }}>{prize.icon}</Text>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: prize.textColor,
            marginTop: 6,
          }}
        >
          {prize.label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const WinExclusiveOffersScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  
  const [revealed, setRevealed] = useState<Prize | null>(null);

  const handlePrizeReveal = (prize: Prize) => {
    setRevealed(prize);
    // short delay to allow user to see the prize, then navigate
    setTimeout(() => {
      (navigation as any).navigate('OneTimeOffer', { prize });
    }, 800);
  };

  const handleContinue = () => {
    // navigate if no prize (fallback)
    (navigation as any).navigate('OneTimeOffer');
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
    <StatusBar barStyle="dark-content" backgroundColor="white" />
    <StyledView className="flex-row justify-between items-center px-6 py-4">
        <StyledTouchableOpacity onPress={() => navigation.goBack()}>
          <StyledText className="text-2xl text-gray-600">←</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    
    
    <StyledView className="flex-1 justify-center items-center px-8">
      {/* Header Text */}
      <StyledText className="text-3xl font-bold text-black text-center leading-tight">
        {t('trial.exclusiveOffers.title')}
      </StyledText>
      <StyledText className="text-lg font-medium text-black text-center leading-tight">
        {t('trial.exclusiveOffers.subtitle')} 
      </StyledText>

      {/* Multiple Prize Boxes */}
      <StyledText className="text-lg text-gray-700 text-center mt-4 mb-6">
        {t('trial.exclusiveOffers.tapToReveal', 'Tap one box to reveal your prize!')}
      </StyledText>

      <StyledView className="flex-row justify-between w-full max-w-md">
        {[0, 1, 2].map((i) => (
          <PrizeBox key={i} disabled={Boolean(revealed)} onReveal={(p) => handlePrizeReveal(p)} />
        ))}
      </StyledView>
    </StyledView>
  </StyledSafeAreaView>
  );
};

export default WinExclusiveOffersScreen; 