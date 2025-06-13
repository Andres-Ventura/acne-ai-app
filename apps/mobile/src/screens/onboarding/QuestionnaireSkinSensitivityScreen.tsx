import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSkinSensitivityScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedSensitivity: string) => {
    // TODO: Save sensitivity to state/storage and navigate to sun exposure screen
    console.log('Selected skin sensitivity:', selectedSensitivity);
    navigation.navigate('QuestionnaireSunExposure' as never);
  };

  return (
    <QuestionnaireScreen
      progress={7/12}
      question={t('questionnaire.skinSensitivity.question')}
      options={[
        { text: t('questionnaire.skinSensitivity.verySensitive') },
        { text: t('questionnaire.skinSensitivity.somewhat') },
        { text: t('questionnaire.skinSensitivity.notVery') },
        { text: t('questionnaire.skinSensitivity.notSure') }
      ]}
      responseKey="skinSensitivity"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSkinSensitivityScreen; 