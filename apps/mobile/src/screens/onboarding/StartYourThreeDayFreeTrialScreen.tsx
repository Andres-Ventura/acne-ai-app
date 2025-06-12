import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);

const StartYourThreeDayFreeTrialScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  const handleContinue = () => {
    navigation.navigate('WinExclusiveOffers' as never);
  };

  const handleRestore = () => {
    // Handle restore purchases
    console.log('Restore purchases');
  };

  const TimelineItem = ({
    iconEmoji,
    title,
    subtitle,
    isLast = false,
    iconBg = '#FFBF2C'
  }: {
    iconEmoji: string;
    title: string;
    subtitle: string;
    isLast?: boolean;
    iconBg?: string | React.ReactNode;
  }) => (
    <StyledView className="flex-row items-start">
      <StyledView className="items-center mr-4 mt-2">
        <StyledView
          className="w-12 h-12 rounded-full items-center justify-center overflow-hidden"
          style={typeof iconBg === 'string' ? { backgroundColor: iconBg } : {}}
        >
          {typeof iconBg !== 'string' && iconBg}
          <StyledText className="text-xl absolute" style={{ zIndex: 1 }}>
            {iconEmoji}
          </StyledText>
        </StyledView>
        {!isLast && selectedPlan === 'yearly' && (
          <StyledView
            className="w-4 h-12 mt-[-5px] mb-[-10px]"
            style={{ backgroundColor: '#FFBF2C', opacity: 0.5 }}
          />
        )}
      </StyledView>
      <StyledView className="flex-1 pt-3">
        <StyledText className="text-lg font-semibold text-gray-900 mb-1">
          {title}
        </StyledText>
        <StyledText className="text-sm text-gray-600 leading-5">
          {subtitle}
        </StyledText>
      </StyledView>
    </StyledView>
  );

  const PricingTier = ({
    plan,
    title,
    price,
    isSelected,
    onSelect,
    badge
  }: {
    plan: 'monthly' | 'yearly';
    title: string;
    price: string;
    isSelected: boolean;
    onSelect: () => void;
    badge?: string;
  }) => (
    <StyledTouchableOpacity
      onPress={onSelect}
      className={`flex-1 p-4 rounded-xl border-2 mx-1 relative ${isSelected
          ? 'border-[#1D8887]'
          : 'border-gray-200 bg-white'
        }`}
    >
      {badge && (
        <StyledView className="absolute -top-3 left-1/2 transform -translate-x-8 bg-[#1EAFAE] px-3 py-1 rounded-full">
          <StyledText className="text-white text-xs font-semibold">
            {badge}
          </StyledText>
        </StyledView>
      )}
      <StyledView className="items-center pt-2">
        <StyledText className={`text-lg font-semibold mb-1 ${isSelected ? 'text-black' : 'text-gray-900'
          }`}>
          {title}
        </StyledText>
        <StyledText className={`text-lg font-bold ${isSelected ? 'text-black' : 'text-gray-900'
          }`}>
          {price}
        </StyledText>
      </StyledView>
    </StyledTouchableOpacity>
  );

  const formatBillingDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      <StyledView className="flex-row justify-between items-center px-6 py-4">
        <StyledTouchableOpacity onPress={() => navigation.goBack()}>
          <StyledText className="text-2xl text-gray-600">←</StyledText>
        </StyledTouchableOpacity>
        <StyledTouchableOpacity onPress={handleRestore}>
          <StyledText className="text-gray-400 text-sm">
            {t('trial.startTrial.restore')}
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <StyledView className="px-6">
          {/* Title */}
          <StyledText className={` text-4xl font-bold text-gray-900 text-center mb-8`}>
            {selectedPlan === 'monthly' ? t('trial.startTrial.alternateTitle') : t('trial.startTrial.title')}
          </StyledText>

          {/* Timeline */}
          <StyledView className="mb-8">
            <TimelineItem
              iconEmoji={selectedPlan === 'monthly' ? "✓" : "🔓"}
              title={selectedPlan === 'monthly' ? t('trial.startTrial.easyAcneScanning') : t('trial.startTrial.today.title')}
              subtitle={selectedPlan === 'monthly' ? t('trial.startTrial.easyAcneScanningSubtitle') : t('trial.startTrial.today.subtitle')}
              iconBg={selectedPlan === 'monthly' ? "white" : "#FFBF2C"}
            />
            <TimelineItem
              iconEmoji={selectedPlan === 'monthly' ? "✓" : "🔔"}
              title={selectedPlan === 'monthly' ? t('trial.startTrial.getYourDreamSkin') : t('trial.startTrial.inTwoDays.title')}
              subtitle={selectedPlan === 'monthly' ? t('trial.startTrial.getYourDreamSkinSubtitle') : t('trial.startTrial.inTwoDays.subtitle')}
              iconBg={selectedPlan === 'monthly' ? "white" : "#FFBF2C"}
            />
            <TimelineItem
              iconEmoji={selectedPlan === 'monthly' ? "✓" : "👑"}
              title={selectedPlan === 'monthly' ? t('trial.startTrial.personalizedRoutine') : t('trial.startTrial.inThreeDays.title')}
              subtitle={selectedPlan === 'monthly' ? t('trial.startTrial.personalizedRoutineSubtitle') : t('trial.startTrial.inThreeDays.subtitle', {
                date: formatBillingDate()
              })}
              iconBg={selectedPlan === 'monthly' ? "white" : <LinearGradient
                colors={['#00F0D0', '#8A5CF6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 6
                }}
              />}
              isLast
            />
          </StyledView>

          {/* Pricing Tiers */}
          <StyledView className="flex-row mb-6">
            <PricingTier
              plan="monthly"
              title={t('trial.startTrial.monthlyTier.title')}
              price={t('trial.startTrial.monthlyTier.price')}
              isSelected={selectedPlan === 'monthly'}
              onSelect={() => setSelectedPlan('monthly')}
            />
            <PricingTier
              plan="yearly"
              title={t('trial.startTrial.yearlyTier.title')}
              price={t('trial.startTrial.yearlyTier.price')}
              isSelected={selectedPlan === 'yearly'}
              onSelect={() => setSelectedPlan('yearly')}
              badge={t('trial.startTrial.yearlyTier.header')}
            />
          </StyledView>

          {/* Payment Info */}
          <StyledView className={`items-center ${selectedPlan === 'monthly' ? '-top-3' : ''}`}>
            <StyledView className="flex-row items-center mb-2">
              <StyledText className="text-[#1EAFAE] text-lg mr-2">✓</StyledText>
              <StyledText className="text-gray-700 font-semibold">
                {selectedPlan === 'monthly' ? t('trial.startTrial.noCommitment') : t('trial.startTrial.payment')}
              </StyledText>
            </StyledView>
            <StyledTouchableOpacity>
              <StyledText className="text-gray-500 underline">
                {t('trial.startTrial.cancel')}
              </StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>
      </StyledScrollView>

      {/* Bottom Section */}
      <StyledView className="px-6 pb-6">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-14 bg-[#1EAFAE] rounded-2xl justify-center items-center mb-4"
          style={{
            borderBottomWidth: 4,
            borderBottomColor: '#1D8887',
          }}
        >
          <StyledText className="text-white font-bold text-base tracking-wider">
            {selectedPlan === 'monthly' ? t('common.continue') : t('trial.startTrial.button')}
          </StyledText>
        </StyledTouchableOpacity>


        <StyledText className="text-center text-gray-500 text-sm">
          {selectedPlan === 'yearly'
            ? t('trial.startTrial.priceNoteYearly')
            : t('trial.startTrial.priceNoteMonthly')
          }
        </StyledText>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default StartYourThreeDayFreeTrialScreen; 