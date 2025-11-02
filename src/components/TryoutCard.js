import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Card = styled.div`
  background: ${props => props.background || colors.background.cardDefault};
  border-radius: ${borderRadius.xl};
  padding: ${spacing.xl};
  box-shadow: ${shadows.sm};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  cursor: pointer;
  transition: all 200ms ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.md};
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  font-size: 11px;
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.accents.success};
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid ${colors.accents.success};
  padding: 4px 10px;
  border-radius: ${borderRadius.md};
  text-transform: uppercase;
  letter-spacing: ${typography.letterSpacing.label};
  align-self: flex-start;
`;

const Title = styled.h3`
  font-size: 20px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  margin: 0;
  
  @media (max-width: 428px) {
    font-size: 18px;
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
  gap: 6px;
  font-size: 14px;
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
  white-space: nowrap;
  
  @media (max-width: 375px) {
    font-size: 13px;
  }
`;

export const TryoutCard = ({
  number = 1,
  questions = 160,
  duration = 195,
  isNew = true,
  background,
  onClick
}) => {
  return (
    <Card background={background} onClick={onClick}>
      {isNew && <StatusBadge>NEW</StatusBadge>}
      <Title>Tryout {number}</Title>
      
      <MetadataContainer>
        <MetadataItem>
          <Icon name="edit" size="16px" color={colors.neutrals.mediumGray} />
          <span>{questions} question</span>
        </MetadataItem>
        <MetadataItem>
          <Icon name="clock" size="16px" color={colors.neutrals.mediumGray} />
          <span>{duration} minutes</span>
        </MetadataItem>
      </MetadataContainer>
    </Card>
  );
};

export default TryoutCard;

