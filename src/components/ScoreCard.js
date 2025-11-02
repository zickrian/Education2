import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';

const Card = styled.div`
  background: ${colors.background.cardDefault};
  border-radius: ${borderRadius.xl};
  padding: ${spacing.xl};
  box-shadow: ${shadows.sm};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.md};
  aspect-ratio: 1 / 1;
  min-height: 150px;
  
  @media (max-width: 428px) {
    padding: ${spacing.lg};
    min-height: 140px;
  }
`;

const Label = styled.div`
  font-size: 14px;
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
  text-align: center;
  line-height: 1.3;
  
  @media (max-width: 428px) {
    font-size: 13px;
  }
`;

const Score = styled.div`
  font-size: 48px;
  font-weight: ${typography.fontWeight.extrabold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: 1;
  letter-spacing: -0.02em;
  
  @media (max-width: 428px) {
    font-size: 42px;
  }
  
  @media (max-width: 375px) {
    font-size: 38px;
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

