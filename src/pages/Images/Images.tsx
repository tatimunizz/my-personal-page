import { useRef, useState } from "react";
import { motion } from "motion/react";
import { PageWrapper } from "@components/PageWrapper/PageWrapper";
import { Window } from "@components/common/Window/Window";
import { photos } from "./photos";
import { Grid, Status, Thumb, Title, Viewer, Protected } from "./Images.styles";

export default function Images() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <PageWrapper>
      <Protected onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()}>
      <Window title="C:\my pictures\film">
        <Title>Film Photography by Tati Muniz</Title>
        <Grid>
          {photos.map((p, i) => (
            <li key={p.src} title={p.name}>
              <Thumb
                onClick={() => open(i)}
                initial={{ opacity: 0, filter: "sepia(1) brightness(2)" }}
                animate={{ opacity: 1, filter: "sepia(0) brightness(1)" }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
                whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <img src={p.src} alt={p.name} loading="lazy" draggable={false} />
                <span>{p.name}.jpg</span>
              </Thumb>
            </li>
          ))}
        </Grid>
        <Status>{photos.length} object(s)</Status>
      </Window>

      <Viewer
        ref={dialogRef}
        aria-label="photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <header>
          {photo.name}.jpg
          <button onClick={() => dialogRef.current?.close()} aria-label="close">x</button>
        </header>
        <motion.img
          key={photo.src}
          src={photo.src}
          alt={photo.name}
          initial={{ opacity: 0, filter: "blur(8px) sepia(1)" }}
          animate={{ opacity: 1, filter: "blur(0px) sepia(0)" }}
          transition={{ duration: 0.5 }}
          draggable={false}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 60) step(info.offset.x > 0 ? -1 : 1);
          }}
        />
        <dl>
          <dt>name</dt><dd>{photo.name}</dd>
          <dt>camera</dt><dd>{photo.camera}</dd>
          <dt>film roll</dt><dd>{photo.film}</dd>
          {photo.place && (<><dt>place</dt><dd>{photo.place}</dd></>)}
        </dl>
        <footer>
          <button onClick={() => step(-1)}>&lt; previous</button>
          <span>{index + 1} of {photos.length}</span>
          <button onClick={() => step(1)}>next &gt;</button>
        </footer>
      </Viewer>
      </Protected>
    </PageWrapper>
  );
}
