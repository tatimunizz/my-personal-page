import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`

  html, body, #root {
    height: 100%;
    margin: 0;
    padding: 0;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Ubuntu Mono', sans-serif;
    font-size: ${prop => prop.theme.typography.fontSize.small};
    background-color: ${props => props.theme.colors.light};
    color: ${props => props.theme.colors.dark};
    
    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
      font-size: ${prop => prop.theme.typography.fontSize.xsmall};
    }
  }

  /* colors fade when the palette changes; :where lets components override */
  :where(*) {
    transition: background-color 0.4s, color 0.4s, border-color 0.4s, box-shadow 0.4s;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }

  a {
    color: ${props => props.theme.colors.light};
    text-decoration: none;
  }

  a:Hover {
    color: ${props => props.theme.colors.secondaryDark};
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    padding: 0;
    font-size: 100%;
    font-weight: normal;
    line-height: 1.2;
  }

  button {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    font: inherit;
    color: inherit;
    cursor: pointer;
    outline: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  ul, ol, li {
    margin: 0;
    padding: 0;
    list-style: none;
  }

`;

export default GlobalStyles;