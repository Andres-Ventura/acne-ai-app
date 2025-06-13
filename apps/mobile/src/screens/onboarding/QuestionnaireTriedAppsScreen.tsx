import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireTriedAppsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedAnswer: string) => {
    // TODO: Save answer to state/storage and navigate to long-term results screen
    console.log('Tried other apps:', selectedAnswer);
    navigation.navigate('AcneLongTermResults' as never);
  };

  return (
    <QuestionnaireScreen
      progress={4/12}
      question={t('questionnaire.triedApps.question')}
      options={[
        { image: require('../../assets/onboarding/tried-other-apps/green_check_icon.png'), text: t('questionnaire.triedApps.yes') },
        { image: require('../../assets/onboarding/tried-other-apps/red_x_icon.png'), text: t('questionnaire.triedApps.no') },
      ]}
      responseKey="triedApps"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireTriedAppsScreen; 