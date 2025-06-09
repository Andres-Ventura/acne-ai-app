import React from 'react';
import { useNavigation } from '@react-navigation/native';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireClearSkinBarriersScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleContinue = (selectedBarrier: string) => {
    // TODO: Save barrier to state/storage and navigate to clearer skin faster screen
    console.log('Selected clear skin barrier:', selectedBarrier);
    navigation.navigate('AcneClearerSkinFaster' as never);
  };

  return (
    <QuestionnaireScreen
      progress={9/12}
      question="Whats stopping you from having clear skin?"
      options={[
        "Lack of consistency", 
        "Unhealthy eating habits", 
        "Lack of support", 
        "Lack of a skincare routine"
      ]}
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireClearSkinBarriersScreen; 