import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  padding-bottom: ${spacing.xxl};
`;

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: ${typography.fontWeight.extrabold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  margin: 0;
  
  @media (max-width: 428px) {
    font-size: 24px;
  }
`;

const MetadataContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const MetadataItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
`;

const DescriptionCard = styled.div`
  background: ${colors.background.cardDefault};
  border-radius: ${borderRadius.xl};
  padding: ${spacing.xl};
  box-shadow: ${shadows.sm};
  
  @media (max-width: 428px) {
    padding: ${spacing.lg};
  }
`;

const DescriptionText = styled.p`
  font-size: 15px;
  font-weight: ${typography.fontWeight.regular};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: 1.7;
  margin: 0;
  text-align: justify;
  
  @media (max-width: 428px) {
    font-size: 14px;
  }
`;

const CTAButton = styled.button`
  background: ${colors.primary.teal};
  color: ${colors.neutrals.white};
  border: none;
  border-radius: ${borderRadius.lg};
  padding: ${spacing.lg} ${spacing.xl};
  font-size: 16px;
  font-weight: ${typography.fontWeight.bold};
  font-family: ${typography.fontFamily.primary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 200ms ease;
  box-shadow: ${shadows.md};
  width: 100%;
  
  &:hover {
    background: ${colors.primary.darkTeal};
    transform: translateY(-2px);
    box-shadow: ${shadows.lg};
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: ${shadows.sm};
  }
  
  @media (max-width: 428px) {
    font-size: 15px;
    padding: ${spacing.md} ${spacing.lg};
  }
`;

export const TryoutDetail = ({
  tryoutNumber = 1,
  questions = 160,
  duration = 195,
  onStart
}) => {
  const description = "Tryout ini terdiri dari total 160 soal dengan durasi pengerjaan 195 menit atau 3 jam 15 menit. Soal terbagi dalam dua komponen utama, yaitu Tes Potensi Skolastik (TPS) yang berjumlah 90 soal dan Tes Literasi yang berjumlah 70 soal. Rincian TPS mencakup Penalaran Umum (30 soal), Pengetahuan dan Pemahaman Umum (20 soal), Pemahaman Bacaan dan Menulis (20 soal), dan Pengetahuan Kuantitatif (20 soal). Sedangkan Tes Literasi mencakup Literasi Bahasa Indonesia (30 soal), Literasi Bahasa Inggris (20 soal), dan Penalaran Matematika (20 soal).";

  return (
    <Container>
      <TitleSection>
        <Title>Tryout {tryoutNumber}</Title>
        <MetadataContainer>
          <MetadataItem>
            <Icon name="edit" size="20px" color={colors.neutrals.mediumGray} />
            <span>{questions} soal</span>
          </MetadataItem>
          <MetadataItem>
            <Icon name="clock" size="20px" color={colors.neutrals.mediumGray} />
            <span>{duration} menit</span>
          </MetadataItem>
        </MetadataContainer>
      </TitleSection>

      <DescriptionCard>
        <DescriptionText>{description}</DescriptionText>
      </DescriptionCard>

      <CTAButton onClick={onStart}>
        Saya Siap Mengerjakan
      </CTAButton>
    </Container>
  );
};

export default TryoutDetail;

