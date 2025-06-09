import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

const languages = [
  { code: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'ZH', name: '中文', flag: '🇨🇳' },
  { code: 'HI', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'AR', name: 'العربية', flag: '🇸🇦' },
];

const LanguageSelector: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleLanguageSelect = (language: any) => {
    setSelectedLanguage(language);
    setModalVisible(false);
  };

  const renderItem = ({ item }: { item: any }) => {
    const isSelected = selectedLanguage.code === item.code;

    return (
      <StyledTouchableOpacity
        onPress={() => handleLanguageSelect(item)}
        className={`flex-row items-center p-3 rounded-lg mb-2 ${isSelected
            ? 'bg-primary-light-teal border border-primary-hover-teal'
            : 'bg-white border border-neutral-light-gray'
          }`}
      >
        <StyledText className="text-xl mr-3">{item.flag}</StyledText>
        <StyledView className="flex-1">
          <StyledText className="text-base font-medium text-neutral-dark-gray">
            {item.name}
          </StyledText>
          <StyledText className="text-sm text-gray-500">{item.code}</StyledText>
        </StyledView>
        {isSelected && (
          <StyledText className="text-primary-teal text-lg">✓</StyledText>
        )}
      </StyledTouchableOpacity>
    );
  };


  return (
    <StyledView>
      {/* Selector button - Pill-shaped with light gray background */}
      <StyledTouchableOpacity
        onPress={() => setModalVisible(true)}
        className="flex-row items-center bg-white px-3 py-1 rounded-full"
        style={{
          borderWidth: 2.5,
          borderColor: '#E5E7EB',
          borderStyle: 'solid',
        }}
      >
        <StyledText className="text-base mr-2">{selectedLanguage.flag}</StyledText>
        <StyledText className="text-[18px] font-bold">
          {selectedLanguage.code}
        </StyledText>
      </StyledTouchableOpacity>

      {/* Modal without styled() */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <StyledSafeAreaView className="flex-1 justify-center items-center bg-black bg-opacity-50">
          <StyledView className="bg-white rounded-custom p-6 w-80 max-h-96">
            <StyledText className="text-lg font-bold text-center mb-4 text-neutral-dark-gray">
              Select Language
            </StyledText>

            <FlatList
              data={languages}
              keyExtractor={(item) => item.code}
              renderItem={renderItem}
              contentContainerStyle={{ paddingBottom: 8 }}
            />

            <StyledTouchableOpacity
              onPress={() => setModalVisible(false)}
              className="mt-4 bg-neutral-light-gray py-3 rounded-lg"
            >
              <StyledText className="text-center text-neutral-dark-gray font-medium">
                Cancel
              </StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledSafeAreaView>
      </Modal>
    </StyledView>
  );
};

export default LanguageSelector;