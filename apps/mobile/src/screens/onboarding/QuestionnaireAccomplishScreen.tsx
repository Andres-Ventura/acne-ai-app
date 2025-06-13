import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireAccomplishScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedGoal: string) => {
    // TODO: Save goal to state/storage and navigate to final screen or dashboard
    console.log('Selected goal:', selectedGoal);
    navigation.navigate('AcneGreatClearSkinPotential' as never);
  };

  return (
    <QuestionnaireScreen
      progress={10 / 12}
      question={t('questionnaire.accomplish.question')}
      options={[
        { text: t('questionnaire.accomplish.stayMotivated') },
        { text: t('questionnaire.accomplish.feelBetter') },
        { text: t('questionnaire.accomplish.lookHealther') },
        { text: t('questionnaire.accomplish.boostEnergy') }
      ]}
      responseKey="goal"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireAccomplishScreen; 