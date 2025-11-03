import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';

const Card = styled.div`
  background: ${colors.background.cardDefault};
  border-radius: ${borderRadius.card};
  padding: ${spacing.xl};
  box-shadow: ${shadows.cardElevation};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.md};
  aspect-ratio: 1;
  
  @media (max-width: 428px) {
    padding: ${spacing.lg};
  }
`;

const Label = styled.h3`
  font-size: 16px;
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
  text-align: center;
  margin: 0;
  
  @media (max-width: 428px) {
    font-size: 14px;
  }
`;

const Score = styled.div`
  font-size: 48px;
  font-weight: ${typography.fontWeight.extrabold};
  color: ${colors.primary.teal};
  font-family: ${typography.fontFamily.primary};
  line-height: 1;
  
  @media (max-width: 428px) {
    font-size: 40px;
  }
`;

export const ScoreCard = ({
  label = "Score",
  score = 0
}) => {
  return (
    <Card>
      <Label>{label}</Label>
      <Score>{score}</Score>
    </Card>
  );
};

export default ScoreCard;

