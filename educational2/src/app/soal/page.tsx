'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { colors, spacing } from '../../theme/tokensV2';
import StatusBar from '../../components/StatusBar';
import BottomNavigation from '../../components/BottomNavigation';
import TopicCard from '../../components/TopicCard';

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

export default function SoalPage() {
  const router = useRouter();

  // UTBK Topics with full descriptions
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

  const handleBackClick = () => {
    router.push('/');
  };

  return (
    <AppContainer>
      <StatusBar 
        title="Soal" 
        showBackButton={true}
        onBackClick={handleBackClick} 
        rightAction={null} 
      />

      <ContentContainer>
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
      </ContentContainer>

      <BottomNavigation activeIndex={2} onChange={() => {}} />
    </AppContainer>
  );
}