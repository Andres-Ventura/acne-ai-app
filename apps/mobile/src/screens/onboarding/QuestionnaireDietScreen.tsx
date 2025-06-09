import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireDietScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedDiet: string) => {
    // TODO: Save diet to state/storage and navigate to accomplish screen
    console.log('Selected diet:', selectedDiet);
    navigation.navigate('QuestionnaireAccomplish' as never);
  };

  return (
    <QuestionnaireScreen
      progress={11/12}
      question="Do you follow a specific diet"
      options={["Classic", "Pescatarian", "Vegetarian", "Vegan"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireDietScreen; 