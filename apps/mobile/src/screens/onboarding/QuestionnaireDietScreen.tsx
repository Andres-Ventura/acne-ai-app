import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireDietScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedDiet: string) => {
    // TODO: Save diet to state/storage and navigate to accomplish screen
    console.log('Selected diet:', selectedDiet);
    navigation.navigate('QuestionnaireAccomplish' as never);
  };

  return (
    <QuestionnaireScreen
      progress={9.5 / 12}
      question={t('questionnaire.diet.question')}
      options={[
        { text: t('questionnaire.diet.classic') },
        { text: t('questionnaire.diet.pescatarian') },
        { text: t('questionnaire.diet.vegetarian') },
        { text: t('questionnaire.diet.vegan') }
      ]}
      responseKey="diet"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireDietScreen; 