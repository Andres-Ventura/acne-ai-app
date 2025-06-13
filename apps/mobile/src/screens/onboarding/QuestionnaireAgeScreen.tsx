import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireAgeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedAge: string) => {
    // TODO: Save age to state/storage and navigate to next question
    console.log('Selected age:', selectedAge);
    navigation.navigate('QuestionnaireHowHeard' as never);
  };

  return (
    <QuestionnaireScreen
      progress={2/12}
      question={t('questionnaire.age.question')}
      options={[
        { image: require('../../assets/onboarding/age-group/under-20.png'), text: t('questionnaire.age.under20') },
  
        { image: require('../../assets/onboarding/age-group/20s.png'), text: t('questionnaire.age.20+') },
        { image: require('../../assets/onboarding/age-group/30s.png'), text: t('questionnaire.age.30+') },
        { image: require('../../assets/onboarding/age-group/40s.png'), text: t('questionnaire.age.40+') },
        { image: require('../../assets/onboarding/age-group/50s.png'), text: t('questionnaire.age.50+') }
      ]}
      responseKey="age"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireAgeScreen; 