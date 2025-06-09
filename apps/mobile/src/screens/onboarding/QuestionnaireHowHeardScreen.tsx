import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireHowHeardScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedSource: string) => {
    // TODO: Save source to state/storage and navigate to next question
    console.log('Selected source:', selectedSource);
    navigation.navigate('QuestionnaireTriedApps' as never);
  };

  return (
    <QuestionnaireScreen
      progress={3/12}
      question="How did you hear about us?"
      options={["Instagram", "Facebook", "Tiktok", "Google", "Youtube"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireHowHeardScreen; 