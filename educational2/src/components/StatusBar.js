import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const StatusBarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.lg} ${spacing.containerPadding};
  height: 70px;
  position: relative;
  z-index: 100;
`;

const BackButton = styled.button`
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 200ms ease;
  padding: 8px;
  
  &:hover {
    opacity: 0.7;
  }
  
  &:active {
    opacity: 0.5;
  }
`;

const PageTitle = styled.h1`
  font-size: ${typography.fontSize.subtitle};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  margin: 0;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
`;

const Spacer = styled.div`
  width: 33px;
`;

export const StatusBar = ({ 
  onBackClick,
  showBackButton = false,
  title,
  rightAction
}) => {
  return (
    <StatusBarContainer>
      {showBackButton ? (
        <BackButton onClick={onBackClick} aria-label="Go back">
          <Icon name="back" size="17px" color={colors.neutrals.darkGray} />
        </BackButton>
      ) : (
        <Spacer />
      )}
      
      {title && <PageTitle>{title}</PageTitle>}
      
      {rightAction || <Spacer />}
    </StatusBarContainer>
  );
};

export default StatusBar;

