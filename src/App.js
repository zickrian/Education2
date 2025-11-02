import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, spacing, gradients } from './theme/tokensV2';
import StatusBar from './components/StatusBar';
import BottomNavigation from './components/BottomNavigation';
import StatCard from './components/StatCard';
import CategorySelector from './components/CategorySelector';
import ContentCard from './components/ContentCard';
import TryoutCard from './components/TryoutCard';
import TopicCard from './components/TopicCard';
import RecommendationsSection from './components/RecommendationsSection';
import TryoutDetail from './components/TryoutDetail';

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

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [selectedTryout, setSelectedTryout] = useState(null);
  const [showStats, setShowStats] = useState(false);

  // UTBK Topics - 7 specific categories (for home page grid)
  const categories = [
    { icon: 'user', label: 'PU', iconColor: colors.primary.teal },
    { icon: 'users', label: 'PPU', iconColor: colors.secondary.orange },
    { icon: 'bulb', label: 'PBM', iconColor: colors.secondary.yellow },
    { icon: 'star', label: 'PK', iconColor: colors.secondary.pink },
    { icon: 'book', label: 'LBI', iconColor: colors.secondary.green },
    { icon: 'books', label: 'LBE', iconColor: colors.primary.darkTeal },
    { icon: 'graduation', label: 'PM', iconColor: colors.secondary.orange },
  ];

  // UTBK Topics with full descriptions (for Topics page)
  const topicsWithDescriptions = [
    {
      icon: 'user',
      iconColor: colors.primary.teal,
      iconBackground: colors.background.cardTinted.blue,
      title: 'Penalaran Umum',
      description: 'Mengukur kemampuan bernalar induktif-deduktif dan memecahkan masalah berbasis informasi singkat secara logis.'
    },
    {
      icon: 'users',
      iconColor: colors.secondary.orange,
      iconBackground: colors.background.cardTinted.yellow,
      title: 'Pengetahuan & Pemahaman Umum',
      description: 'Menilai pemahaman inti teks, makna kata/frasa, dan hubungan antar paragraf dari berbagai bidang.'
    },
    {
      icon: 'bulb',
      iconColor: colors.secondary.yellow,
      iconBackground: colors.background.cardTinted.yellow,
      title: 'Pemahaman Bacaan & Menulis',
      description: 'Menguji pemahaman struktur bacaan, kaidah PUEBI, kalimat efektif, kohesi, dan koherensi.'
    },
    {
      icon: 'star',
      iconColor: colors.secondary.pink,
      iconBackground: colors.background.cardTinted.pink,
      title: 'Pengetahuan Kuantitatif',
      description: 'Menilai penguasaan matematika dasar untuk penalaran numerik dan penyelesaian soal kontekstual.'
    },
    {
      icon: 'book',
      iconColor: colors.secondary.green,
      iconBackground: colors.background.cardTinted.green,
      title: 'Literasi Bahasa Indonesia',
      description: 'Mengukur kemampuan memahami, menggunakan, mengevaluasi, dan merefleksikan teks berbahasa Indonesia.'
    },
    {
      icon: 'books',
      iconColor: colors.primary.darkTeal,
      iconBackground: colors.background.cardTinted.blue,
      title: 'Literasi Bahasa Inggris',
      description: 'Menilai pemahaman esensi bacaan dan kemampuan menganalisis argumen dalam teks bahasa Inggris.'
    },
    {
      icon: 'graduation',
      iconColor: colors.secondary.orange,
      iconBackground: colors.background.cardTinted.yellow,
      title: 'Penalaran Matematika',
      description: 'Menguji penerapan konsek, prosedur, dan fakta matematika untuk memecahkan masalah kontekstual.'
    }
  ];

  const handleNavChange = (index, item) => {
    setActiveTab(index);
    setShowRecommendations(false);
    setSelectedTryout(null);
    
    // Middle button (index 1) navigates to Stats page
    if (index === 1) {
      setShowStats(true);
    } else {
      setShowStats(false);
    }
    
    console.log('Navigation changed to:', item.label);
  };

  const handleTryoutClick = (tryoutNumber) => {
    setSelectedTryout(tryoutNumber);
  };

  const handleBackFromTryout = () => {
    setSelectedTryout(null);
  };

  const handleStartTryout = () => {
    console.log('Starting tryout:', selectedTryout);
    // TODO: Navigate to tryout execution page
  };

  // Determine if we should show bottom navigation
  const showBottomNav = !showRecommendations && !selectedTryout;

  return (
    <AppContainer>
      <StatusBar
        showBackButton={showRecommendations || selectedTryout || showStats || activeTab === 2}
        onBackClick={() => {
          if (selectedTryout) {
            handleBackFromTryout();
          } else if (showRecommendations) {
            setShowRecommendations(false);
          } else if (showStats) {
            setShowStats(false);
            setActiveTab(0);
          } else if (activeTab === 2) {
            setActiveTab(0);
          }
        }}
        title={
          selectedTryout 
            ? `Tryout ${selectedTryout}` 
            : showRecommendations 
              ? 'Tryout'
              : showStats
                ? 'Stats'
                : (activeTab === 0 ? '' : activeTab === 2 ? 'Soal' : 'Settings')
        }
      />

      <ContentContainer>
        {selectedTryout ? (
          <Section>
            <TryoutDetail
              tryoutNumber={selectedTryout}
              questions={160}
              duration={195}
              onStart={handleStartTryout}
            />
          </Section>
        ) : showStats ? (
          <>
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
          </>
        ) : showRecommendations ? (
          <>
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
          </>
        ) : activeTab === 0 && (
          <>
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
                categories={categories.slice(0, 3)}
                onViewAll={() => setActiveTab(2)}
                onCategoryClick={(cat) => console.log('Category:', cat.label)}
              />
            </Section>

            <Section>
              <RecommendationsSection 
                title="Tryout"
                totalCount={2}
                onViewAll={() => setShowRecommendations(true)}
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
          </>
        )}

        {activeTab === 2 && (
          <>
            <Section>
              <SectionTitle>All Soal</SectionTitle>
              <TopicList>
                {topicsWithDescriptions.map((topic, index) => (
                  <TopicCard
                    key={index}
                    icon={topic.icon}
                    iconColor={topic.iconColor}
                    iconBackground={topic.iconBackground}
                    title={topic.title}
                    description={topic.description}
                    onClick={() => console.log('Topic clicked:', topic.title)}
                  />
                ))}
              </TopicList>
            </Section>
          </>
        )}

        {activeTab === 3 && (
          <>
            <Section>
              <SectionTitle>Settings</SectionTitle>
              <ContentCard
                title="Account Settings"
                description="Manage your profile and preferences"
                background={colors.background.cardDefault}
                onClick={() => console.log('Settings clicked')}
              />
            </Section>
          </>
        )}
      </ContentContainer>

      {showBottomNav && (
        <BottomNavigation
          activeIndex={activeTab}
          onChange={handleNavChange}
        />
      )}
    </AppContainer>
  );
}

export default App;

