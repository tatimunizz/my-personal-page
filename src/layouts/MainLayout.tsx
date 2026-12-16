import { Header } from "@components/Header/Header";
import { useLocation, useOutlet } from "react-router-dom";
import { Footer } from "@components/Footer/Footer";
import { SideBar } from "@components/SideBar/SideBar";
import { BootScreen } from "@components/BootScreen";
import { LayoutContainer, MainContent } from "./MainLayout.styles";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useClickPosition } from "@contexts/ClickPositionContext";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

export default function MainLayout() {
  const location = useLocation();
  // useOutlet keeps the old page on screen while it animates out
  const outlet = useOutlet();
  const { position } = useClickPosition();
  const frameRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState("50% 0px");
  const [booting, setBooting] = useState(() => !sessionStorage.getItem("booted"));

  const finishBoot = useCallback(() => {
    sessionStorage.setItem("booted", "1");
    setBooting(false);
  }, []);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (position && frame) {
      setOrigin(`${position.x - frame.getBoundingClientRect().left}px 0px`);
    }
  }, [position]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {booting && <BootScreen onDone={finishBoot} />}
      </AnimatePresence>
      {!booting && (
        <LayoutContainer>
          <motion.div initial={{ y: "-100%" }} animate={{ y: 0 }} transition={{ duration: 0.4 }} style={{ position: "relative", zIndex: 20 }}>
            <Header />
          </motion.div>
          <MainContent>
            <div ref={frameRef} style={{ width: "100%", minWidth: 0 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, scale: 0.15 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", duration: 0.45, bounce: 0.25 }}
                  style={{ width: "100%", transformOrigin: origin }}
                >
                  {outlet}
                </motion.div>
              </AnimatePresence>
            </div>
            <SideBar />
          </MainContent>
          <Footer />
        </LayoutContainer>
      )}
    </MotionConfig>
  );
}
