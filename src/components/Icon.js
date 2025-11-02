import React from 'react';
import styled from 'styled-components';
import ICONS from '../constants/icons';

const IconWrapper = styled.i`
  font-size: ${props => props.size || '24px'};
  color: ${props => props.color || 'currentColor'};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  
  ${props => props.className && `
    /* Additional custom classes */
  `}
`;

/**
 * Icon Component
 * Wrapper for Flaticon Uicons
 * 
 * @param {string} name - Icon name from ICONS constant
 * @param {string} size - Font size (e.g., '24px', '1.5rem')
 * @param {string} color - Icon color
 * @param {string} className - Additional CSS classes
 */
export const Icon = ({ name, size, color, className = '' }) => {
  const iconClass = ICONS[name] || name;
  
  return (
    <IconWrapper
      className={`fi ${iconClass} ${className}`}
      size={size}
      color={color}
      aria-hidden="true"
    />
  );
};

export default Icon;

