import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireAgeScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedAge: string) => {
    // TODO: Save age to state/storage and navigate to next question
    console.log('Selected age:', selectedAge);
    navigation.navigate('QuestionnaireHowHeard' as never);
  };

  return (
    <QuestionnaireScreen
      progress={2/12}
      question="What is your age bracket?"
      options={["Under 20", "20s", "30s", "40s", "50+"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireAgeScreen; 