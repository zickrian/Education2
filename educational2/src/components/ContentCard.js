import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const CardWrapper = styled.div`
  opacity: ${props => props.isDismissed ? 0 : 1};
  transform: translateY(${props => props.isDismissed ? '-10px' : '0'});
  transition: opacity 300ms ease-out, transform 300ms ease-out;
  max-height: ${props => props.isDismissed ? '0' : '1000px'};
  overflow: hidden;
`;

const Card = styled.div`
  background: ${props => props.background || colors.background.cardTinted.yellow};
  border-radius: ${borderRadius.card};
  padding: ${spacing.xl};
  box-shadow: ${shadows.sm};
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  position: relative;
  cursor: ${props => props.clickable ? 'pointer' : 'default'};
  transition: all 200ms ease;
  
  ${props => props.clickable && `
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${shadows.md};
    }
    
    &:active {
      transform: scale(0.98);
    }
  `}
`;

const StatusBadge = styled.div`
  font-size: ${typography.fontSize.label};
  font-weight: ${typography.fontWeight.semibold};
  color: ${props => props.color || colors.secondary.orange};
  font-family: ${typography.fontFamily.primary};
  text-transform: uppercase;
  letter-spacing: ${typography.letterSpacing.label};
`;

const Title = styled.h4`
  font-size: ${typography.fontSize.subtitle};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  line-height: ${typography.lineHeight.subtitle};
  margin: 0;
`;

const Description = styled.p`
  font-size: ${typography.fontSize.caption};
  font-weight: ${typography.fontWeight.regular};
  color: ${colors.neutrals.mediumGray};
  font-family: ${typography.fontFamily.primary};
  line-height: ${typography.lineHeight.caption};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const DismissButton = styled.button`
  position: absolute;
  top: ${spacing.lg};
  right: ${spacing.lg};
  width: 36px;
  height: 36px;
  border-radius: ${borderRadius.full};
  background: ${colors.neutrals.white};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${shadows.sm};
  cursor: pointer;
  transition: all 200ms ease;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: ${shadows.md};
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

export const ContentCard = ({
  statusBadge,
  statusBadgeColor,
  title = "Content Title",
  description = "Description text goes here",
  dismissible = false,
  onDismiss,
  background,
  onClick
}) => {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleDismiss = (e) => {
    // Prevent any default behavior and stop propagation
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    // Prevent multiple clicks during animation
    if (isAnimating) return;
    
    console.log('Dismissing content card');
    setIsAnimating(true);
    setIsDismissed(true);
    
    // Wait for animation to complete before hiding
    setTimeout(() => {
      setIsVisible(false);
      if (onDismiss) {
        try {
          onDismiss();
        } catch (error) {
          console.warn('Error in onDismiss callback:', error);
        }
      }
    }, 300);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <CardWrapper isDismissed={isDismissed}>
      <Card background={background} onClick={onClick} clickable={!!onClick}>
        {statusBadge && (
          <StatusBadge color={statusBadgeColor}>{statusBadge}</StatusBadge>
        )}
        <Title>{title}</Title>
        <Description>{description}</Description>
        
        {dismissible && (
          <DismissButton 
            type="button"
            onClick={handleDismiss} 
            aria-label="Dismiss reminder"
            title="Dismiss"
          >
            <Icon name="check" size="20px" color={colors.accents.success} />
          </DismissButton>
        )}
      </Card>
    </CardWrapper>
  );
};

export default ContentCard;

