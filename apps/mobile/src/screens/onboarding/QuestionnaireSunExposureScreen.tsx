import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireSunExposureScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedExposure: string) => {
    // TODO: Save exposure to state/storage and navigate to clear skin barriers screen
    console.log('Selected sun exposure:', selectedExposure);
    navigation.navigate('QuestionnaireClearSkinBarriers' as never);
  };

  return (
    <QuestionnaireScreen
      progress={8/12}
      question="How often are you in the sun?"
      options={[
        "Rarely (0 to 1 hour a day)", 
        "Sometimes (1 to 3 hours a day)", 
        "Often (3+ hours a day)", 
        "Not sure"
      ]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireSunExposureScreen; 