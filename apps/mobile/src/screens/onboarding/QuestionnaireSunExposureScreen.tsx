import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSunExposureScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedExposure: string) => {
    // TODO: Save exposure to state/storage and navigate to clear skin barriers screen
    console.log('Selected sun exposure:', selectedExposure);
    navigation.navigate('QuestionnaireClearSkinBarriers' as never);
  };

  return (
    <QuestionnaireScreen
      progress={8/12}
      question={t('questionnaire.sunExposure.question')}
      options={[
        { text: t('questionnaire.sunExposure.minimal') },
        { text: t('questionnaire.sunExposure.moderate') },
        { text: t('questionnaire.sunExposure.high') },
        { text: t('questionnaire.sunExposure.varies') }
      ]}
      responseKey="sunExposure"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSunExposureScreen; 