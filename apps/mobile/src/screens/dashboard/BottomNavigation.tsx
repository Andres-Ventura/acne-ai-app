import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledImage = styled(Image);

export type TabKey = 'Home' | 'Scan' | 'Routine' | 'Progress' | 'Profile';

interface BottomNavigationProps {
  onTabPress: (tab: TabKey) => void;
}

const tabs: { key: TabKey; label: string }[] = [
  { key: 'Home', label: 'Home' },
  { key: 'Routine', label: 'Routine' },
  { key: 'Scan', label: 'Scan' },
  { key: 'Progress', label: 'Progress' },
  { key: 'Profile', label: 'Profile' },
];

const emojiMap = {
  Home: require('../../assets/navigation/home.png'),
  Routine: require('../../assets/navigation/routine.png'),
  Scan: require('../../assets/navigation/scan.png'),
  Progress: require('../../assets/navigation/progress.png'),
  Profile: require('../../assets/navigation/profile.png'),
};

const BottomNavigation: React.FC<BottomNavigationProps> = ({ onTabPress }) => {
  return (
    <StyledView className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <StyledView className="flex-row justify-between  py-2">
        {tabs.map(tab => {
          return (
            <StyledTouchableOpacity
              key={tab.key}
              onPress={() => onTabPress(tab.key)}
              className="flex-1 items-center justify-center py-1"
              activeOpacity={0.85}
            >
              <StyledImage
                source={emojiMap[tab.key]}
                className="w-12 h-12"
              />
            </StyledTouchableOpacity>
          );
        })}
      </StyledView>
      {/* Safe area bottom padding */}
      <StyledView className="h-6 bg-white" />
    </StyledView>
  );
};

export default BottomNavigation; 