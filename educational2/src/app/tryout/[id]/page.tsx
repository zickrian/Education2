'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { colors, spacing } from '../../../theme/tokensV2';
import StatusBar from '../../../components/StatusBar';
import TryoutDetail from '../../../components/TryoutDetail';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(180deg, #E0E8F0 0%, #D4DCE6 100%);
`;

const ContentContainer = styled.div`
  max-width: 500px;
  margin: 0 auto;
  padding: 0 ${spacing.containerPadding} ${spacing['2xl']};
`;

const Section = styled.section`
  margin-bottom: ${spacing.sectionGap};
`;

interface TryoutDetailPageProps {
  params: {
    id: string;
  };
}

export default function TryoutDetailPage({ params }: TryoutDetailPageProps) {
  const router = useRouter();
  const tryoutNumber = parseInt(params.id);

  const handleBackClick = () => {
    router.push('/tryout');
  };

  const handleStartTryout = () => {
    console.log('Starting tryout:', tryoutNumber);
    // TODO: Navigate to tryout execution page
  };

  return (
    <AppContainer>
      <StatusBar 
        title={`Tryout ${tryoutNumber}`} 
        showBackButton={true}
        onBackClick={handleBackClick} 
        rightAction={null} 
      />

      <ContentContainer>
        <Section>
          <TryoutDetail
            tryoutNumber={tryoutNumber}
            questions={160}
            duration={195}
            onStart={handleStartTryout}
          />
        </Section>
      </ContentContainer>
    </AppContainer>
  );
}