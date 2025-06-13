import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireHowHeardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedSource: string) => {
    // TODO: Save source to state/storage and navigate to next question
    console.log('Selected source:', selectedSource);
    navigation.navigate('QuestionnaireTriedApps' as never);
  };

  return (
    <QuestionnaireScreen
      progress={3/12}
      question={t('questionnaire.howHeard.question')}
      options={[
        { image: require('../../assets/onboarding/socials/instagram.png'), text: t('questionnaire.howHeard.instagram') },
        { image: require('../../assets/onboarding/socials/facebook.png'), text: t('questionnaire.howHeard.facebook') },
        { image: require('../../assets/onboarding/socials/tiktok.png'), text: t('questionnaire.howHeard.tiktok') },
        { image: require('../../assets/onboarding/socials/google.png'), text: t('questionnaire.howHeard.google') },
        { image: require('../../assets/onboarding/socials/youtube.png'), text: t('questionnaire.howHeard.youtube') }
      ]}
      responseKey="howHeard"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireHowHeardScreen; 