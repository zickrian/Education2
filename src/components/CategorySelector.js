import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, typography } from '../theme/tokensV2';
import Icon from './Icon';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  
  @media (max-width: 428px) {
    gap: 10px;
  }
`;

const CategoryItem = styled.button`
  background: ${colors.background.cardDefault};
  border: none;
  border-radius: ${borderRadius.lg};
  padding: 16px 12px;
  box-shadow: ${shadows.sm};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 200ms ease;
  aspect-ratio: 1 / 1;
  gap: 8px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.md};
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (max-width: 428px) {
    padding: 12px 8px;
  }
`;

const CategoryIconContainer = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent !important;
  padding: 0;
  flex-shrink: 0;
  
  @media (max-width: 375px) {
    width: 28px;
    height: 28px;
  }
`;

const CategoryLabel = styled.span`
  font-size: 12px;
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutrals.darkGray};
  font-family: ${typography.fontFamily.primary};
  text-align: center;
  line-height: 1.2;
  width: 100%;
  word-break: break-word;
  
  @media (max-width: 375px) {
    font-size: 11px;
  }
`;

export const CategorySelector = ({
  title = "Categories",
  totalCount,
  categories = [],
  onViewAll,
  onCategoryClick
}) => {
  return (
    <Container>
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
      
      <Grid>
        {categories.map((category, index) => (
          <CategoryItem
            key={index}
            onClick={() => onCategoryClick && onCategoryClick(category)}
          >
            <CategoryIconContainer>
              <Icon name={category.icon} size="32px" color={category.iconColor || colors.primary.teal} />
            </CategoryIconContainer>
            <CategoryLabel>{category.label}</CategoryLabel>
          </CategoryItem>
        ))}
      </Grid>
    </Container>
  );
};

export default CategorySelector;

