import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireAccomplishScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedGoal: string) => {
    // TODO: Save goal to state/storage and navigate to final screen or dashboard
    console.log('Selected goal:', selectedGoal);
    navigation.navigate('AcneGreatClearSkinPotential' as never);
  };

  return (
    <QuestionnaireScreen
      progress={12/12}
      question="What would you like to accomplish"
      options={[
        "Stay motivated and consistent", 
        "Feel better about my skin", 
        "Look healthier", 
        "Boost my energy and mood"
      ]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireAccomplishScreen; 