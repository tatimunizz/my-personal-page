// components/Toolbar.tsx
import styled from 'styled-components';
import { Download, SprayImage, Trash } from 'pixelarticons/react';
import { IconButton } from '@components/common/IconButton/IconButton';

const Tip = styled.span`
  position: relative;
  &::after {
    content: attr(data-tip);
    position: absolute;
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
    padding: 2px 6px;
    background: #ffffe1;
    color: #000;
    border: 1px solid #000;
    font-size: 12px;
    white-space: nowrap;
    pointer-events: none;
    visibility: hidden;
  }
  &:hover::after, &:focus-within::after { visibility: visible; }
`

const ToolButton = styled(IconButton)<{ $active?: boolean}>`
  color: ${props => props.$active ? props.theme.colors.medium : props.theme.colors.dark};
  opacity: ${props => props.$active ? 1 : 0.7};
  transition: all 0.2s;
  &:hover {
    opacity: 1;
    color: ${props => props.theme.colors.medium};
  }
`

interface ToolbarProps {
  isBucketMode: boolean;
  onToggleBucket: () => void;
  onSave: () => void;
  onClear: () => void;
}

export function Toolbar({ isBucketMode, onToggleBucket, onSave, onClear }: ToolbarProps) {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Tip data-tip="fill">
      <ToolButton size={24} onClick={onToggleBucket} $active={isBucketMode}>
        <SprayImage />
      </ToolButton>
      </Tip>
      <Tip data-tip="delete">
      <ToolButton size={24} onClick={onClear}>
        <Trash/>
      </ToolButton>
      </Tip>
      <Tip data-tip="download">
      <ToolButton size={24} onClick={onSave}>
        <Download />
      </ToolButton>
      </Tip>
    </div>
  );
}