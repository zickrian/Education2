import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.lg};
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  margin: 0;
`;

const CountBadge = styled.div`
  background: ${colors.primary.teal};
  color: ${colors.neutrals.white};
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${borderRadius.full};
  font-size: ${typography.fontSize.caption};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  min-width: 28px;
  text-align: center;
`;

const ViewAllButton = styled.button`
  background: transparent;
  border: none;
  color: ${colors.primary.teal};
  font-size: ${typography.fontSize.caption};
  font-weight: ${typography.fontWeight.semibold};
  font-family: ${typography.fontFamily.primary};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  transition: all 200ms ease;
  
  &:hover {
    transform: translateX(2px);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

export const RecommendationsSection = ({ 
  title = "Tryout",
  totalCount,
  onViewAll,
  children 
}) => {
  return (
    <>
      <Header>
        <HeaderLeft>
          <Title>{title}</Title>
          {totalCount !== undefined && <CountBadge>{totalCount}</CountBadge>}
        </HeaderLeft>
        {onViewAll && (
          <ViewAllButton onClick={onViewAll}>
            View all
            <Icon name="forward" size="14px" />
          </ViewAllButton>
        )}
      </Header>
      {children}
    </>
  );
};

export default RecommendationsSection;

