'use client';

import React from 'react';
import styled from 'styled-components';
import { colors, spacing } from '../../theme/tokensV2';
import StatusBar from '../../components/StatusBar';
import BottomNavigation from '../../components/BottomNavigation';
import ScoreCard from '../../components/ScoreCard';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(180deg, #E0E8F0 0%, #D4DCE6 100%);
  padding-bottom: 90px;
`;

const ContentContainer = styled.div`
  max-width: 500px;
  margin: 0 auto;
  padding: 0 ${spacing.containerPadding} ${spacing['2xl']};
`;

const Section = styled.section`
  margin-bottom: ${spacing.sectionGap};
`;

const ScoreGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${spacing.lg};
  
  @media (max-width: 428px) {
    gap: ${spacing.md};
  }
`;

export default function StatsPage() {
  return (
    <AppContainer>
      <StatusBar
        title="Stats"
        onBackClick={() => {}}
        rightAction={null}
      />

      <ContentContainer>
        <Section>
          <ScoreGrid>
            <ScoreCard label="Skor Tertinggi" score={600} />
            <ScoreCard label="Skor Target" score={800} />
          </ScoreGrid>
        </Section>
      </ContentContainer>

      <BottomNavigation activeIndex={1} onChange={() => {}} />
    </AppContainer>
  );
}