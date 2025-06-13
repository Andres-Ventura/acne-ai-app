import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSkinConcernsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedConcern: string) => {
    // TODO: Save concern to state/storage and navigate to skin sensitivity screen
    console.log('Selected skin concern:', selectedConcern);
    navigation.navigate('QuestionnaireSkinSensitivity' as never);
  };

  return (
    <QuestionnaireScreen
      progress={6/12}
      question={t('questionnaire.skinConcerns.question')}
      options={[
        { text: t('questionnaire.skinConcerns.notSure') },
        { text: t('questionnaire.skinConcerns.acne') },
        { text: t('questionnaire.skinConcerns.wrinklesFinelines') },
        { text: t('questionnaire.skinConcerns.dryflakyskin') },
        { text: t('questionnaire.skinConcerns.enlargedPores') }
      ]}
      responseKey="skinConcerns"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSkinConcernsScreen; 