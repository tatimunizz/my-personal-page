import { useEffect } from "react";
import { motion } from "motion/react";
import styled from "styled-components";

const Screen = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.dark};
  color: ${({ theme }) => theme.colors.light};
`;

const lines = ["starting personal computer...", "loading widgets... ok", "welcome!"];

export function BootScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    window.addEventListener("keydown", onDone);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onDone);
    };
  }, [onDone]);

  return (
    <Screen onClick={onDone} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      {lines.map((line, i) => (
        <motion.p key={line} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.2 + i * 0.45, duration: 0 }}>
          {line}
        </motion.p>
      ))}
    </Screen>
  );
}
