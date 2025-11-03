import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Card = styled.div`
  background: ${colors.background.cardDefault};
  border-radius: ${borderRadius.card};
  padding: 24px;
  box-shadow: ${shadows.cardElevation};
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  
  @media (max-width: 428px) {
    padding: 20px;
  }
`;

const Title = styled.h3`
  font-size: 20px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: ${typography.lineHeight.title};
  margin: 0 0 ${spacing.md} 0;
  
  @media (max-width: 428px) {
    font-size: 18px;
  }
`;

const MetricContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
`;

const MetricRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
`;

const MainValue = styled.div`
  font-size: 48px;
  font-weight: ${typography.fontWeight.extrabold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: 1.1;
  letter-spacing: -0.02em;
  
  @media (max-width: 428px) {
    font-size: 40px;
  }
  
  @media (max-width: 375px) {
    font-size: 36px;
  }
`;

const SubValue = styled.div`
  font-size: 24px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: 1.2;
  
  @media (max-width: 428px) {
    font-size: 20px;
  }
  
  @media (max-width: 375px) {
    font-size: 18px;
  }
`;

const Percentage = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.accents.success};
  font-family: ${typography.fontFamily.primary};
  margin-top: 8px;
  
  @media (max-width: 428px) {
    font-size: 14px;
  }
`;

export const StatCard = ({
  title = "Kamu Telah Mengerjakan",
  mainValue = "1 dari 10",
  subValue = "TO UTBK",
  percentage = "10%"
}) => {
  return (
    <Card>
      <Title>{title}</Title>
      
      <MetricContainer>
        <MetricRow>
          <MainValue>{mainValue}</MainValue>
          <SubValue>{subValue}</SubValue>
        </MetricRow>
        <Percentage>
          <Icon name="check" size="16px" />
          <span>{percentage}</span>
        </Percentage>
      </MetricContainer>
    </Card>
  );
};

export default StatCard;

