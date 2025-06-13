import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export type TabKey = 'Home' | 'Scan' | 'Routine' | 'Progress' | 'Profile';

interface BottomNavigationProps {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
}
// 
const tabs: { key: TabKey; label: string }[] = [
  { key: 'Home', label: 'Home' },
  { key: 'Scan', label: 'Scan' },
  { key: 'Routine', label: 'Routine' },
  { key: 'Progress', label: 'Progress' },
  { key: 'Profile', label: 'Profile' },
];

const emojiMap: Record<TabKey, string> = {
  Home: '🏠',
  Routine: '✅',
  Scan: '📷',
  Progress: '📈',
  Profile: '👤',
};

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabPress }) => {
  return (
    <StyledView className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <StyledView className="flex-row justify-between px-4 py-2">
        {tabs.map(tab => {
          const isActive = tab.key === activeTab;
          return (
            <StyledTouchableOpacity
              key={tab.key}
              onPress={() => onTabPress(tab.key)}
              className="flex-1 items-center py-1"
              activeOpacity={0.85}
            >
              <StyledText
                className={`text-lg ${isActive ? 'text-[#1EAFAE]' : 'text-gray-400'}`}
              >
                {emojiMap[tab.key]}
              </StyledText>
              <StyledText
                className={`text-xs mt-1 ${isActive ? 'text-[#1EAFAE] font-semibold' : 'text-gray-500'}`}
              >
                {tab.label}
              </StyledText>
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