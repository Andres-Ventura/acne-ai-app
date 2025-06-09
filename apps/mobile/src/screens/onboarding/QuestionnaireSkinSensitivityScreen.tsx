import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSkinSensitivityScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedSensitivity: string) => {
    // TODO: Save sensitivity to state/storage and navigate to sun exposure screen
    console.log('Selected skin sensitivity:', selectedSensitivity);
    navigation.navigate('QuestionnaireSunExposure' as never);
  };

  return (
    <QuestionnaireScreen
      progress={7/12}
      question="How sensitive is your skin?"
      options={["Very sensitive", "Somewhat sensitive", "Not sensitive", "Not sure"]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSkinSensitivityScreen; 