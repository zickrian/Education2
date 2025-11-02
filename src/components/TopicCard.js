import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Card = styled.div`
  background: ${colors.background.cardDefault};
  border-radius: ${borderRadius.xl};
  padding: ${spacing.xl};
  box-shadow: ${shadows.sm};
  display: flex;
  align-items: center;
  gap: ${spacing.lg};
  cursor: pointer;
  transition: all 200ms ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.md};
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  @media (max-width: 428px) {
    padding: ${spacing.lg};
    gap: ${spacing.md};
  }
`;

const IconContainer = styled.div`
  width: 56px;
  height: 56px;
  min-width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${borderRadius.lg};
  background: ${props => props.background || colors.background.cardTinted.blue};
  flex-shrink: 0;
  
  @media (max-width: 428px) {
    width: 48px;
    height: 48px;
    min-width: 48px;
  }
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  margin: 0;
  line-height: 1.3;
  
  @media (max-width: 428px) {
    font-size: 16px;
  }
`;

const Description = styled.p`
  font-size: 14px;
  font-weight: ${typography.fontWeight.regular};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
  line-height: 1.5;
  margin: 0;
  
  @media (max-width: 428px) {
    font-size: 13px;
  }
`;

export const TopicCard = ({
  icon = 'book',
  iconColor,
  iconBackground,
  title = "Topic Title",
  description = "Topic description goes here",
  onClick
}) => {
  return (
    <Card onClick={onClick}>
      <IconContainer background={iconBackground}>
        <Icon name={icon} size="28px" color={iconColor || colors.primary.teal} />
      </IconContainer>
      <Content>
        <Title>{title}</Title>
        <Description>{description}</Description>
      </Content>
    </Card>
  );
};

export default TopicCard;

