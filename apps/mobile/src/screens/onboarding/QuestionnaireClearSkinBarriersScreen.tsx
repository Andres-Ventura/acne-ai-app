import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QuestionnaireScreen from './QuestionnaireScreen';

const QuestionnaireClearSkinBarriersScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleContinue = (selectedBarrier: string) => {
    // TODO: Save barrier to state/storage and navigate to clearer skin faster screen
    console.log('Selected clear skin barrier:', selectedBarrier);
    navigation.navigate('AcneClearerSkinFaster' as never);
  };

  return (
    <QuestionnaireScreen
      progress={9/12}
      question={t('questionnaire.clearSkinBarriers.question')}
      options={[
        { text: t('questionnaire.clearSkinBarriers.timeConstraints') },
        { text: t('questionnaire.clearSkinBarriers.confusingInfo') },
        { text: t('questionnaire.clearSkinBarriers.productCost') },
        { text: t('questionnaire.clearSkinBarriers.lackOfMotivation') },
        { text: t('questionnaire.clearSkinBarriers.other') }
      ]}
      responseKey="clearSkinBarriers"
      onContinue={handleContinue}
    />
  );
};

export default QuestionnaireClearSkinBarriersScreen; 