import React from 'react';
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

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);

const StarRating: React.FC = () => {
  return (
    <StyledView className="flex-row justify-center items-center mb-8">
      {[1, 2, 3, 4, 5].map((star) => (
        <StyledText key={star} className="text-4xl mx-1">
          ⭐
        </StyledText>
      ))}
    </StyledView>
  );
};

const ProfilePictures: React.FC = () => {
  return (
    <StyledView className="flex-row justify-center items-center mb-8">
      <StyledView className="w-16 h-16 bg-gray-300 rounded-full mr-2" />
      <StyledView className="w-16 h-16 bg-gray-400 rounded-full mr-2" />
      <StyledView className="w-16 h-16 bg-gray-500 rounded-full" />
    </StyledView>
  );
};

const TestimonialCard: React.FC<{ name: string; text: string }> = ({ name, text }) => {
  return (
    <StyledView className="bg-gray-50 rounded-2xl p-4 mb-4 mx-4">
      <StyledView className="flex-row items-center mb-3">
        <StyledView className="w-10 h-10 bg-gray-300 rounded-full mr-3" />
        <StyledView className="flex-1">
          <StyledText className="font-semibold text-gray-800 mb-1">{name}</StyledText>
          <StyledView className="flex-row">
            {[1, 2, 3, 4, 5].map((star) => (
              <StyledText key={star} className="text-yellow-400 text-sm mr-1">
                ⭐
              </StyledText>
            ))}
          </StyledView>
        </StyledView>
      </StyledView>
      <StyledText className="text-gray-700 text-sm leading-5">{text}</StyledText>
    </StyledView>
  );
};

const GiveUsARatingScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  
  const handleContinue = () => {
    console.log('Continue to notifications reminder');
    navigation.navigate('NotificationsReminder' as never);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <StyledView className="flex-1 px-6 pt-12">
          {/* Header */}
          <StyledText className="text-3xl font-bold text-gray-800 text-center mb-8">
            Give us a rating
          </StyledText>
          
          {/* Star Rating */}
          <StarRating />
          
          {/* Tagline */}
          <StyledText className="text-xl font-semibold text-gray-800 text-center mb-6">
            acne ai was made{'\n'}for clear skins
          </StyledText>
          
          {/* Profile Pictures */}
          <ProfilePictures />
          
          {/* Testimonials */}
          <TestimonialCard 
            name="Daniel Kiets"
            text="acne ai changed my life I thought I was a goner with my acne but acne ai game up from the ashes and saved me"
          />
          
          <TestimonialCard 
            name="Daniel Kiets"
            text="acne ai changed my life I thought I was a goner with my acne but acne ai"
          />
        </StyledView>
      </StyledScrollView>
      
      {/* Continue Button */}
      <StyledView className="px-4 pb-8">
        <StyledTouchableOpacity
          onPress={handleContinue}
          className="w-full h-14 bg-[#1EAFAE] rounded-[14px] justify-center items-center"
          style={{
            borderBottomWidth: 4,
            borderBottomColor: '#1D8887',
          }}
        >
          <StyledText className="text-white font-bold text-[15px] uppercase">
            CONTINUE
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default GiveUsARatingScreen; 