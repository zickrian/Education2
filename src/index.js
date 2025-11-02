import React from 'react';
import ReactDOM from 'react-dom/client';
import { createGlobalStyle } from 'styled-components';
import App from './App';
import { colors, typography, gradients } from './theme/tokensV2';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: ${typography.fontFamily.primary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${gradients.background};
    color: ${colors.neutrals.darkGray};
    overscroll-behavior-y: contain;
  }
  
  button {
    font-family: ${typography.fontFamily.primary};
  }
  
  /* Disable pull-to-refresh on mobile */
  html {
    overscroll-behavior: none;
  }
  
  /* Mobile optimizations */
  @media (max-width: 768px) {
    body {
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
  }
`;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GlobalStyle />
    <App />
  </React.StrictMode>
);
