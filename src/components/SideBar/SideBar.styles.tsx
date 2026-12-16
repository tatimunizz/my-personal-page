import { Accordion } from "@components/common/Accordion/Accordion";
import { AccordionButton } from "@components/common/Accordion/Accordion.styles";
import styled from "styled-components";

export const StyledSideBar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;
  // flex: 0 0 32vw;
  // width: 32vw;
  flex: 0 0 clamp(260px, 23vw, 380px);
  min-width: 0;

  * { min-width: 0; }

  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    order: -1;
    flex: none;
    width: 100%;
  }
`

export const MobileAccordion = styled(Accordion)`
  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: flex;
    gap: 24px;
    padding: 0px 20px;
    padding-bottom: ${(props) => (props.isOpen ? "20px" : "0px")};
    background-color: ${(props) => props.theme.colors.light};
    border: 2px solid ${(props) => props.theme.colors.dark};
    box-shadow: 8px 8px 0px ${(props) => props.theme.colors.dark};

    &:hover {
      transition: all 0.3s ease;
      transform: scale(1.01);
    }
  }
  
  > ${AccordionButton} {
    display: none;
    @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
      display: flex;
      border-bottom: ${(props) => (props.isOpen ? "2px solid " + props.theme.colors.dark : "none")};
    }
  }

  }
`

export const SideBarContent = styled.div<{ isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;

  @media (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: ${(props) => (props.isOpen ? `flex` : "none")};
  }
`
