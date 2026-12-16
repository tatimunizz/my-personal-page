import { motion } from "motion/react";
import styled from "styled-components";

export const Title = styled.h1`
  && { font-size: ${({ theme }) => theme.typography.fontSize.large}; }
  margin-bottom: 16px;
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, 132px);
  justify-content: center;
  gap: 16px 12px;
  padding: 0;
  list-style: none;
`;

export const Thumb = styled(motion.button)`
  width: 132px;
  flex-direction: column;
  gap: 6px;
  padding: 8px 8px 6px;
  background: #fff;
  color: #000;
  border: 2px solid;
  border-color: #fff #555 #555 #fff;
  box-shadow: 4px 4px 0 ${({ theme }) => theme.colors.dark};

  img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
  span {
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  &:focus-visible { outline: 3px dashed ${({ theme }) => theme.colors.secondaryDark}; }
`;

export const Status = styled.p`
  margin-top: 16px;
  border-top: 2px solid ${({ theme }) => theme.colors.medium};
  padding-top: 8px;
`;

export const Viewer = styled.dialog`
  margin: auto;
  padding: 0;
  border: 2px solid ${({ theme }) => theme.colors.dark};
  width: min(760px, 94vw);
  max-height: 92dvh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.secondaryLight};
  color: ${({ theme }) => theme.colors.dark};

  &::backdrop { background: rgba(0, 0, 0, 0.6); }
  &[open] { animation: open-window 0.25s steps(6); }
  @keyframes open-window { from { transform: scale(0.3); opacity: 0; } }

  header, footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
  }
  header { background: ${({ theme }) => theme.colors.medium}; }
  footer button {
    padding: 8px 16px;
    border: 2px solid;
    border-color: #fff #555 #555 #fff;
  }
  footer button:active { border-color: #555 #fff #fff #555; }

  img {
    display: block;
    width: 100%;
    max-height: 55dvh;
    object-fit: contain;
    background: #000;
    touch-action: pan-y;
  }
  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 16px;
    padding: 12px;
  }
  dt { font-weight: bold; }
`;

export const Protected = styled.div`
  width: 100%;
  img {
    -webkit-user-drag: none;
    -webkit-touch-callout: none;
    user-select: none;
  }
`;
