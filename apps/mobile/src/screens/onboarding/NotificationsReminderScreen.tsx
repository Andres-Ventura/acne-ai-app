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

const NotificationsReminderScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  
  const handleAllow = () => {
    console.log('Allow notifications');
    navigation.navigate('DoYouHaveAReferralCode' as never);
  };

  const handleDontAllow = () => {
    console.log('Don\'t allow notifications');
    navigation.navigate('DoYouHaveAReferralCode' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <StyledView className="flex-1 justify-center items-center px-6">
        {/* Notification Bell Icon */}
        <StyledView className="mb-8">
          <StyledImage 
            source={require('../../assets/notification.png')}
            className="w-16 h-16"
            resizeMode="contain"
          />
        </StyledView>
        
        {/* Character Mascot */}
        <StyledView className="mb-12">
          <StyledImage 
            source={require('../../assets/main-character.png')}
            className="w-24 h-24"
            resizeMode="contain"
          />
        </StyledView>
        
        {/* Title */}
        <StyledText className="text-2xl font-bold text-gray-800 mb-12 text-center">
          {t('features.notifications.title')}
        </StyledText>
        
        {/* Notification Permission Card */}
        <StyledView className="w-full bg-white rounded-3xl p-6 border-2 border-gray-300">
          <StyledText className="text-xl font-bold text-black text-center mb-8">
            {t('features.notifications.subtitle')}
          </StyledText>
          
          {/* Button Row */}
          <StyledView className="flex-row space-x-4">
            {/* Don't Allow Button */}
            <StyledTouchableOpacity
              onPress={handleDontAllow}
              className="flex-1 h-14 bg-white rounded-xl justify-center items-center"
            >
              <StyledText className="text-gray-600 font-bold text-base">
                {t('features.notifications.dontAllow')}
              </StyledText>
            </StyledTouchableOpacity>
            
            {/* Allow Button */}
            <StyledTouchableOpacity
              onPress={handleAllow}
              className="flex-1 h-14 rounded-[14px] justify-center items-center bg-[#1EAFAE]"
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
              <StyledText className="text-white font-bold text-base">
                {t('features.notifications.allow')}
              </StyledText>
            </StyledTouchableOpacity>
          </StyledView>
          
        </StyledView>
      </StyledView>

      
    </StyledSafeAreaView>
  );
};

export default NotificationsReminderScreen; 