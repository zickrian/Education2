'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { colors, spacing } from '../../theme/tokensV2';
import StatusBar from '../../components/StatusBar';
import TryoutCard from '../../components/TryoutCard';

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

const SectionTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: ${colors.neutrals.darkGray};
  margin: ${spacing.xl} 0 ${spacing.lg} 0;
`;

const TopicList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

export default function TryoutPage() {
  const router = useRouter();

  const handleBackClick = () => {
    router.push('/');
  };

  const handleTryoutClick = (tryoutNumber: number) => {
    router.push(`/tryout/${tryoutNumber}`);
  };

  return (
    <AppContainer>
      <StatusBar 
        title="Tryout" 
        showBackButton={true}
        onBackClick={handleBackClick} 
        rightAction={null} 
      />

      <ContentContainer>
        <Section>
          <SectionTitle>All Tryout</SectionTitle>
          <TopicList>
            <TryoutCard
              number={2}
              questions={160}
              duration={195}
              isNew={true}
              background={colors.background.cardDefault}
              onClick={() => handleTryoutClick(2)}
            />
            <TryoutCard
              number={1}
              questions={160}
              duration={195}
              isNew={true}
              background={colors.background.cardDefault}
              onClick={() => handleTryoutClick(1)}
            />
          </TopicList>
        </Section>
      </ContentContainer>
    </AppContainer>
  );
}