import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { styled } from 'nativewind';
import { useTranslation } from 'react-i18next';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const languages = [
  { code: 'EN', langCode: 'en', flag: '🇺🇸' },
  { code: 'ES', langCode: 'es', flag: '🇪🇸' },
  { code: 'ZH', langCode: 'zh', flag: '🇨🇳' },
  { code: 'HI', langCode: 'hi', flag: '🇮🇳' },
  { code: 'AR', langCode: 'ar', flag: '🇸🇦' },
];

const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // Sync selectedLanguage with current i18n language
  useEffect(() => {
    const currentLang = languages.find(lang => lang.langCode === i18n.language) || languages[0];
    setSelectedLanguage(currentLang);
  }, [i18n.language]);

  const handleSelect = (language: any) => {
    setSelectedLanguage(language);
    setDropdownVisible(false);
    // Change the app language globally
    i18n.changeLanguage(language.langCode);
  };

  return (
    <StyledView className="relative z-50">
      {/* Language button */}
      <StyledTouchableOpacity
        onPress={() => setDropdownVisible((prev) => !prev)}
        className="flex-row items-center bg-white px-3 py-1 rounded-full"
        style={{
          borderWidth: 2.5,
          borderColor: '#E5E7EB',
          width: 80,
        }}
      >
        <StyledText className="text-base mr-2">{selectedLanguage.flag}</StyledText>
        <StyledText className="text-[18px] font-bold">{selectedLanguage.code}</StyledText>
      </StyledTouchableOpacity>

      {/* Dropdown */}
      {dropdownVisible && (
        <StyledView
          className="absolute top-12 bg-white rounded-xl border border-neutral-light-gray shadow-lg"
          style={{
            width: 80,
          }}
        >
          {languages.map((lang) => {
            const isSelected = selectedLanguage.code === lang.code;
            return (
              <StyledTouchableOpacity
                key={lang.code}
                onPress={() => handleSelect(lang)}
                className={`flex-row items-center px-3 py-2 ${isSelected
                  ? 'bg-primary-light-teal border border-primary-hover-teal rounded-md'
                  : ''
                  }`}
              >
                <StyledText className="text-lg mr-2">{lang.flag}</StyledText>
                <StyledText className="text-sm font-bold text-neutral-dark-gray">
                  {lang.code}
                </StyledText>

              </StyledTouchableOpacity>
            );
          })}
        </StyledView>
      )}
    </StyledView>
  );
};

export default LanguageSelector;
