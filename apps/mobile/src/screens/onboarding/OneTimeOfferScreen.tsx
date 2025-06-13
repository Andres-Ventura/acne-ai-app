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
import { useNavigation, useRoute } from '@react-navigation/native';

interface Prize {
  label: string;
  icon: string;
  color: string;
  textColor: string;
}

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledImage = styled(Image);

// Sparkle component
const Sparkle: React.FC<{ style?: any }> = ({ style }) => (
  <View style={[{ position: 'absolute' }, style]}>
    <Text style={{ fontSize: 18, color: '#B2F5EA' }}>✺</Text>
  </View>
);

const OneTimeOfferScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;
  const prize: Prize | undefined = route.params?.prize;

  // Briefly show the congratulation plan page, then navigate to the try acne ai screen
  const handleClose = () => {
    navigation.navigate('CongratulationCustomPlanReady' as never);
    setTimeout(() => {
      navigation.navigate('WeWantYouToTryAcneAIForFree' as never);
    }, 500); // 2-second delay
  };

  const handleClaimOffer = () => {
    // TODO: this should open a payment screen
    // TODO: then navigate to the create account screen
    navigation.navigate('CreateAnAccount' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {/* Close button */}
      <StyledView className="flex-row justify-start p-4">
        <StyledTouchableOpacity onPress={handleClose}>
          <StyledText className="text-2xl text-gray-700">×</StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      <StyledView className="flex-1 items-center px-6">
        {/* Title */}
        <StyledText className="text-2xl font-bold text-black text-center mt-2 mb-4 tracking-wide">
          ONE TIME OFFER
        </StyledText>

        {/* Discount card */}
        <StyledView className="rounded-2xl px-8 py-7 mb-4" style={{ backgroundColor: '#1EAFAE', borderWidth: 2, borderColor: '#E6F7F7', shadowColor: '#1EAFAE', shadowOpacity: 0.08, shadowRadius: 8 }}>
          <StyledText className="text-white text-3xl font-bold text-center mb-1" style={{ letterSpacing: 1 }}>
            {prize?.label ?? '80% OFF'}
          </StyledText>
          <StyledText className="text-white text-xl text-center" style={{ letterSpacing: 1 }}>
            FOREVER
          </StyledText>
        </StyledView>

        {/* Pricing */}
        <StyledView className="flex-row items-center justify-center mb-2">
          <StyledText className="text-xl font-bold text-black mr-2" style={{ textDecorationLine: 'line-through' }}>
            $59.99
          </StyledText>
          <StyledText className="text-xl text-gray-500">$2.49 <StyledText style={{ fontSize: 16, fontWeight: '400' }}>/mo</StyledText></StyledText>
        </StyledView>

        {/* Mascot */}
        <StyledView className="mb-2 mt-2">
          <StyledImage
            source={require('../../assets/main-character.png')}
            className="w-24 h-24"
            resizeMode="contain"
          />
        </StyledView>

        {/* Warning message */}
        <StyledView className="flex-row items-center justify-center mb-2 mt-1">
          <StyledText style={{ fontSize: 16, marginRight: 6 }}>⚠️</StyledText>
          <StyledText className="text-base text-black font-medium">This offer wont be there once you close it</StyledText>
        </StyledView>

        {/* Pricing plan */}
        <StyledView className="w-full max-w-sm rounded-2xl overflow-hidden mb-4" style={{ borderWidth: 1.5, borderColor: '#1EAFAE' }}>
          <StyledView className="bg-[#1EAFAE] items-center py-2">
            <StyledText className="text-white text-base font-bold tracking-wider">LOWEST PRICE EVER</StyledText>
          </StyledView>
          <StyledView className="bg-white flex-row justify-between items-center px-4 py-3">
            <StyledView>
              <StyledText className="text-lg font-bold text-black">Yearly</StyledText>
              <StyledText className="text-sm text-gray-500">12mo • $29.99</StyledText>
            </StyledView>
            <StyledText className="text-lg font-bold text-black">$2.49 <StyledText style={{ fontSize: 16, fontWeight: '400' }}>/mo</StyledText></StyledText>
          </StyledView>
        </StyledView>

        {/* Claim button */}
        <StyledTouchableOpacity
          onPress={handleClaimOffer}
          className="w-full max-w-sm bg-[#1EAFAE] py-4 rounded-2xl items-center shadow-lg mb-2"
          activeOpacity={0.9}
          style={{ borderBottomWidth: 4, borderBottomColor: '#179b9a' }}
        >
          <StyledText className="text-white font-bold text-lg tracking-wider">
            CLAIM YOUR ONE TIME OFFER
          </StyledText>
        </StyledTouchableOpacity>

        {/* Footer text */}
        <StyledText className="text-center text-gray-500 text-base mt-2 mb-2">
          Cancel anytime Money back guarantee
        </StyledText>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default OneTimeOfferScreen;