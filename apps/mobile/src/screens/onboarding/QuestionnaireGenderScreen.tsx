import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';
import SessionStorage from 'react-native-session-storage';

const QuestionnaireGenderScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = async (selectedGender: string) => {
    SessionStorage.setItem('selectedGender', selectedGender);
    navigation.navigate('QuestionnaireAge' as never);
  };

  return (
    <QuestionnaireScreen
      progress={1/6} // First question out of 6
      question={t('questionnaire.gender.question')}
      options={[
        {
          image: require('../../assets/onboarding/gender/male.png'), // Replace with green checkmark
          text: t('questionnaire.gender.male')
        },
        {
          image: require('../../assets/onboarding/gender/female.png'), // Replace with green checkmark
          text: t('questionnaire.gender.female')
        },
        {
          image: require('../../assets/onboarding/gender/other.png'), // Replace with green checkmark
          text: t('questionnaire.gender.other')
        }
      ]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireGenderScreen; 