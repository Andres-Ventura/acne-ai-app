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
import ConfettiCannon from 'react-native-confetti-cannon';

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
const PrizeBox: React.FC<{ disabled?: boolean; onReveal: (prize: Prize, origin: { x: number; y: number }) => void }> = ({ disabled, onReveal }) => {
  const [opened, setOpened] = useState(false);
  const [prize] = useState<Prize>(() => defaultPrizes[Math.floor(Math.random() * defaultPrizes.length)]);
  const [layout, setLayout] = useState<{ x: number; y: number; width: number; height: number }>({ x: 0, y: 0, width: 0, height: 0 });

  const frontOpacity = useRef(new Animated.Value(1)).current;
  const backOpacity = useRef(new Animated.Value(0)).current;

  const openBox = () => {
    if (opened || disabled) return;
    setOpened(true);

    // Inform parent immediately so confetti aligns with flip
    const origin = {
      x: layout.x + layout.width / 2,
      y: layout.y + layout.height / 2,
    };
    onReveal(prize, origin);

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
    ]).start();
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={openBox}
      disabled={opened || disabled}
      onLayout={(e) => setLayout(e.nativeEvent.layout)}
    >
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
  const [confettiConfig, setConfettiConfig] = useState<{ show: boolean; origin: { x: number; y: number } | null }>({ show: false, origin: null });

  const handlePrizeReveal = (prize: Prize, origin: { x: number; y: number }) => {
    setRevealed(prize);
    setConfettiConfig({ show: true, origin });
    // short delay to allow user to see the prize, then navigate
    setTimeout(() => {
      (navigation as any).navigate('OneTimeOffer', { prize });
    }, 2000);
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
    
    
    <StyledView className="flex-1 px-6">
      {/* Header Text */}
      <StyledText className="text-3xl font-bold text-black text-center leading-tight mb-2">
        {t('trial.exclusiveOffers.title')}
      </StyledText>
      <StyledText className="text-lg font-medium text-black text-center leading-tight">
        {t('trial.exclusiveOffers.subtitle')} 
      </StyledText>

      {/* Multiple Prize Boxes */}
      <StyledView className="flex-1 justify-start mt-32">
        <StyledText className="text-lg text-gray-700 text-center mb-6">
          {t('trial.exclusiveOffers.tapToReveal', 'Tap one box to reveal your prize!')}
        </StyledText>

        <StyledView className="flex-row justify-between w-full max-w-md">
          {[0, 1, 2].map((i) => (
            <PrizeBox key={i} disabled={Boolean(revealed)} onReveal={handlePrizeReveal} />
          ))}
        </StyledView>

        {confettiConfig.show && confettiConfig.origin && (
          <ConfettiCannon
            count={120}
            origin={confettiConfig.origin}
            fadeOut
            fallSpeed={3000}
            explosionSpeed={400}
            onAnimationEnd={() => setConfettiConfig({ show: false, origin: null })}
          />
        )}
      </StyledView>
    </StyledView>
  </StyledSafeAreaView>
  );
};

export default WinExclusiveOffersScreen; 