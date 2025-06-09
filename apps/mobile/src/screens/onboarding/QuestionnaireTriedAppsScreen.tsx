import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireTriedAppsScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedAnswer: string) => {
    // TODO: Save answer to state/storage and navigate to long-term results screen
    console.log('Tried other apps:', selectedAnswer);
    navigation.navigate('AcneLongTermResults' as never);
  };

  return (
    <QuestionnaireScreen
      progress={4/12}
      question="Have you tried other acne care apps?"
      options={["No", "Yes"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireTriedAppsScreen; 