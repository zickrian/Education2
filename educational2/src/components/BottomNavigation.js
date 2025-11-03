'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { colors, shadows } from '../theme/tokensV2';
import Icon from './Icon';

const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 70px;
  background: ${colors.neutrals.white};
  box-shadow: ${shadows.navShadow};
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 20px;
  z-index: 1000;
`;

const NavItem = styled.button`
  background: ${props => props.active ? 'rgba(16, 155, 254, 0.1)' : 'transparent'};
  border: none;
  border-radius: 50%;
  padding: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 200ms ease;
  width: 48px;
  height: 48px;
  position: relative;
  
  &:hover {
    background: rgba(16, 155, 254, 0.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
`;

/**
 * BottomNavigation Component
 * Simplified 3-item navigation with Flaticon Uicons
 */
export const BottomNavigation = ({
  activeIndex = 0,
  onChange
}) => {
  const [active, setActive] = useState(activeIndex);
  const router = useRouter();
  
  const navItems = [
    { id: 'home', icon: 'home', label: 'Home', path: '/' },
    { id: 'stats', icon: 'target', label: 'Stats', path: '/stats' },
    { id: 'settings', icon: 'settings', label: 'Settings', path: '/settings' }
  ];
  
  const handleClick = (index) => {
    setActive(index);
    router.push(navItems[index].path);
    onChange && onChange(index, navItems[index]);
  };
  
  return (
    <NavContainer>
      {navItems.map((item, index) => (
        <NavItem
          key={item.id}
          active={active === index}
          onClick={() => handleClick(index)}
          aria-label={item.label}
          aria-current={active === index ? 'page' : undefined}
        >
          <Icon 
            name={item.icon} 
            size="24px" 
            color={active === index ? colors.primary.teal : colors.neutrals.mediumGray}
          />
          <VisuallyHidden>{item.label}</VisuallyHidden>
        </NavItem>
      ))}
    </NavContainer>
  );
};

export default BottomNavigation;

