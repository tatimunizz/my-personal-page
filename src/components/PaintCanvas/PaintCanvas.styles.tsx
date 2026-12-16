import styled from "styled-components";

export const StyledPaintCanvas= styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: space-between;
`

export const Canvas = styled.canvas`
  width: 100%;
  height: auto;
  image-rendering: crisp-edges; 
  image-rendering: pixelated;
  border: 1px solid ${props => props.theme.colors.light};
  cursor: crosshair;

  touch-action: none;
`

export const CanvasTools = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
`

export const CanvasArea = styled.div`
  position: relative;
  line-height: 0;
`

export const Swatch = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 18px;
  height: 18px;
  border: 2px solid #fff;
  outline: 1px solid #000;
  opacity: 0;
  pointer-events: none;
`
