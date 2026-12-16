import {
  SideBarContent,
  StyledSideBar,
  MobileAccordion,
} from "./SideBar.styles";
import { PalettePicker } from "@components/PalettePicker/PalettePicker";
import { PaintCanvas } from "@components/PaintCanvas/PaintCanvas";
import { useState } from "react";
import { motion } from "motion/react";
import { WeatherWidget } from "@components/WeatherWidget/WeatherWidget";
import { MusicPlayer } from "@components/MusicPlayer/MusicPlayer";

const popIn = (i: number) => ({
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: 0.3 + i * 0.15, type: "spring" as const, bounce: 0.3 },
});

export function SideBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <StyledSideBar>
      <MobileAccordion isOpen={isOpen} onToggle={toggleOpen} buttonText="view widgets" >
        <SideBarContent isOpen={isOpen}>
          <motion.div {...popIn(0)}><WeatherWidget /></motion.div>
          <motion.div {...popIn(1)}><PalettePicker /></motion.div>
          <motion.div {...popIn(2)}><PaintCanvas /></motion.div>
          <motion.div {...popIn(3)}><MusicPlayer /></motion.div>
        </SideBarContent>
      </MobileAccordion>
    </StyledSideBar>
  );
}
