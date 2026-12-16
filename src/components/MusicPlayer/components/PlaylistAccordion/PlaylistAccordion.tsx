import { AnimatePresence, motion } from "motion/react";
import { Accordion } from "@components/common/Accordion/Accordion";
import { TrackItem, TrackList } from "./PlaylistAccodrion.styles";
import type { Track } from "components/MusicPlayer/types";

interface PlaylistAccordionProps {
  isOpen: boolean;
  onToggle: () => void;
  tracks: Track[];
  currentTrack: Track | null;
  onTrackClick: (track: Track) => void;
}

export function PlaylistAccordion({
  isOpen,
  onToggle,
  tracks,
  currentTrack,
  onTrackClick,
}: PlaylistAccordionProps) {

  return (
    <Accordion isOpen={isOpen} onToggle={onToggle} buttonText="playlist">
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <TrackList>
              {tracks.map((track, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                >
                  <TrackItem
                    title={track.title}
                    $isActive={currentTrack?.title === track.title}
                    onClick={() => onTrackClick(track)}
                  >
                    {track.title}
                  </TrackItem>
                </motion.div>
              ))}
            </TrackList>
          </motion.div>
        )}
      </AnimatePresence>
    </Accordion>
  );
}
