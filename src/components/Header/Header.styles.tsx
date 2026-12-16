import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";

export const StyledHeader = styled.header`
  background-color: ${(props) => props.theme.colors.dark};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${(props) => props.theme.global.padding};
  gap: 24px;

  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    position: relative;
    padding: 10px 16px;
    gap: 12px;
  }

  @media (min-width: 1700px) {
    padding: 32px 20%;
  }
`;

export const HeaderTitle = styled(Link)`
  display: flex;
  text-decoration: none;
  color: ${(props) => props.theme.colors.light};
  gap: 10px;
  flex-direction: column;

  span {
    font-size: ${(props) => props.theme.typography.fontSize.large};
  }

  p {
    font-size: ${(props) => props.theme.typography.fontSize.medium};
  }

  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    span {
      font-size: ${(props) => props.theme.typography.fontSize.medium};
    }

    p {
      font-size: ${(props) => props.theme.typography.fontSize.small};
    }
  }
`;

export const StartButton = styled.button`
  display: none;
  padding: 8px 14px;
  background: ${(props) => props.theme.colors.light};
  color: ${(props) => props.theme.colors.dark};
  border: 3px solid;
  border-color: #fff #555 #555 #fff;
  &[aria-expanded="true"] { border-color: #555 #fff #fff #555; }

  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: flex;
  }
`;

export const NavBar = styled.nav<{ $open: boolean }>`
  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: ${(props) => (props.$open ? "block" : "none")};
    position: absolute;
    top: 100%;
    right: 16px;
    min-width: 190px;
    padding: 8px;
    background: ${(props) => props.theme.colors.dark};
    color: ${(props) => props.theme.colors.light};
    border: 2px solid ${(props) => props.theme.colors.light};
    animation: menu-open 0.25s steps(5);

    ul { flex-direction: column; gap: 4px; }
    a { flex-direction: row; gap: 12px; padding: 8px; }
  }

  @keyframes menu-open {
    from { clip-path: inset(0 0 100% 0); }
    to { clip-path: inset(0); }
  }

  ul {
    list-style: none;
    display: flex;
    gap: clamp(8px, 8vw, 68px);
    padding: 0;
    margin: 0;
    }
  }
`;

export const NavLinkStyled = styled(NavLink)`
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  padding: 4px;
  
  transition:
    transform 0.1s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    box-shadow: 4px 4px 0px ${(props) => props.theme.colors.secondaryDark};
    color: ${(props) => props.theme.colors.secondaryDark};
  }

  &:hover svg {
    animation: hop 0.4s steps(4);
  }

  @keyframes hop {
    50% { transform: translateY(-6px); }
  }

  &:active {
    transform: scale(0.95);
  }
`;
