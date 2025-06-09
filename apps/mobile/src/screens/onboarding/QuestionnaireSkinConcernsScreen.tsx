import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSkinConcernsScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedConcern: string) => {
    // TODO: Save concern to state/storage and navigate to skin sensitivity screen
    console.log('Selected skin concern:', selectedConcern);
    navigation.navigate('QuestionnaireSkinSensitivity' as never);
  };

  return (
    <QuestionnaireScreen
      progress={6/12}
      question="What are your skin concerns?"
      options={[
        "Not sure I just want better skin", 
        "Acne", 
        "Wrinkles & fine lines", 
        "Dry & flaky skin", 
        "Enlarged pores"
      ]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSkinConcernsScreen; 