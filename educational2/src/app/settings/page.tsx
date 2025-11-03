'use client';

import React from 'react';
import styled from 'styled-components';
import { colors, spacing } from '../../theme/tokensV2';
import StatusBar from '../../components/StatusBar';
import BottomNavigation from '../../components/BottomNavigation';
import ContentCard from '../../components/ContentCard';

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

export default function SettingsPage() {
  return (
    <AppContainer>
      <StatusBar title="Account Settings" onBackClick={() => {}} rightAction={null} />

      <ContentContainer>
        <Section>
          <ContentCard
            statusBadge={undefined}
            statusBadgeColor={undefined}
            title="Profile Information"
            description="View and edit your personal details"
            background={colors.background.cardDefault}
            onClick={() => console.log('Profile clicked')}
            onDismiss={() => {}}
          />
        </Section>

        <Section>
          <ContentCard
            statusBadge={undefined}
            statusBadgeColor={undefined}
            title="Preferences"
            description="Customize your learning experience"
            background={colors.background.cardDefault}
            onClick={() => console.log('Preferences clicked')}
            onDismiss={() => {}}
          />
        </Section>

        <Section>
          <ContentCard
            statusBadge={undefined}
            statusBadgeColor={undefined}
            title="Notifications"
            description="Manage notification settings"
            background={colors.background.cardDefault}
            onClick={() => console.log('Notifications clicked')}
            onDismiss={() => {}}
          />
        </Section>

        <Section>
          <ContentCard
            statusBadge={undefined}
            statusBadgeColor={undefined}
            title="Privacy & Security"
            description="Control your privacy settings"
            background={colors.background.cardDefault}
            onClick={() => console.log('Privacy clicked')}
            onDismiss={() => {}}
          />
        </Section>
      </ContentContainer>

      <BottomNavigation activeIndex={2} onChange={() => {}} />
    </AppContainer>
  );
}