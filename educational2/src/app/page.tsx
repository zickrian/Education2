'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { colors, spacing, gradients } from '../theme/tokensV2';
import StatusBar from '../components/StatusBar';
import BottomNavigation from '../components/BottomNavigation';
import StatCard from '../components/StatCard';
import CategorySelector from '../components/CategorySelector';
import ContentCard from '../components/ContentCard';
import TryoutCard from '../components/TryoutCard';
import RecommendationsSection from '../components/RecommendationsSection';

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${gradients.background};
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

export default function HomePage() {
  const [showRecommendations, setShowRecommendations] = useState(false);
  const router = useRouter();

  // UTBK Topics - 7 specific categories (for home page grid)
  const categories: any[] = [
    { icon: 'user', label: 'PU', iconColor: colors.primary.teal },
    { icon: 'users', label: 'PPU', iconColor: colors.secondary.orange },
    { icon: 'bulb', label: 'PBM', iconColor: colors.secondary.yellow },
    { icon: 'star', label: 'PK', iconColor: colors.secondary.pink },
    { icon: 'book', label: 'LBI', iconColor: colors.secondary.green },
    { icon: 'books', label: 'LBE', iconColor: colors.primary.darkTeal },
    { icon: 'graduation', label: 'PM', iconColor: colors.secondary.orange },
  ];

  const handleTryoutClick = (tryoutNumber: number) => {
    router.push(`/tryout/${tryoutNumber}`);
  };

  const handleViewAllTryouts = () => {
    router.push('/tryout');
  };

  const handleViewAllSoal = () => {
    router.push('/soal');
  };

  return (
    <AppContainer>
      <StatusBar title="" onBackClick={() => {}} rightAction={null} />

      <ContentContainer>
        <Section>
          <StatCard
            title="Kamu Telah Mengerjakan"
            mainValue="1 dari 10"
            subValue="TO UTBK"
            percentage="10%"
          />
        </Section>

        <Section>
          <ContentCard
            statusBadge="REMINDER"
            statusBadgeColor={colors.secondary.orange}
            title="Complete Your Daily Lesson"
            description="Practice today to improve your skills and reach your learning goals"
            dismissible={true}
            background={colors.background.cardTinted.yellow}
            onClick={() => console.log('Content card clicked')}
            onDismiss={() => console.log('Daily lesson dismissed')}
          />
        </Section>

        <Section>
          <CategorySelector
            title="Explore Soal"
            totalCount={7}
            categories={categories.slice(0, 3)}
            onViewAll={handleViewAllSoal}
            onCategoryClick={(cat: any) => console.log('Category:', cat.label)}
          />
        </Section>

        <Section>
          <RecommendationsSection 
            title="Tryout"
            totalCount={2}
            onViewAll={handleViewAllTryouts}
          >
            <TryoutCard
              number={2}
              questions={160}
              duration={195}
              isNew={true}
              background={colors.background.cardDefault}
              onClick={() => handleTryoutClick(2)}
            />
          </RecommendationsSection>
        </Section>

        <Section style={{ marginTop: spacing.lg }}>
          <TryoutCard
            number={1}
            questions={160}
            duration={195}
            isNew={true}
            background={colors.background.cardDefault}
            onClick={() => handleTryoutClick(1)}
          />
        </Section>
      </ContentContainer>

      <BottomNavigation activeIndex={0} onChange={() => {}} />
    </AppContainer>
  );
}
