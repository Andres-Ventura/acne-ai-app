import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireGenderScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedGender: string) => {
    // TODO: Save gender to state/storage and navigate to next question
    console.log('Selected gender:', selectedGender);
    navigation.navigate('QuestionnaireAge' as never);
  };

  return (
    <QuestionnaireScreen
      progress={1/6} // First question out of 6
      question="What is your Gender?"
      options={["Male", "Female", "Other"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireGenderScreen; 