"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { slides } from "./slides";
import { createSoundscape } from "./soundscape";

const sectionVariants = {
  initial: (cut) => (cut ? { opacity: 0 } : { opacity: 0, filter: "blur(10px)" }),
  animate: (cut) => ({
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: cut ? 0.05 : 0.8 },
  }),
  exit: (cut) => ({
    opacity: 0,
    filter: cut ? "blur(0px)" : "blur(10px)",
    transition: { duration: cut ? 0.05 : 0.8 },
  }),
};

export default function Deck() {
  const [index, setIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const soundRef = useRef(null);
  const total = slides.length;
  const scene = slides[index];

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const toggleSound = useCallback(() => {
    if (soundRef.current) {
      soundRef.current.stop();
      soundRef.current = null;
      setSoundOn(false);
    } else {
      soundRef.current = createSoundscape();
      soundRef.current.setMode(scene.sound ?? "dark");
      setSoundOn(true);
    }
  }, [scene.sound]);

  useEffect(() => {
    if (scene.sound) soundRef.current?.setMode(scene.sound);
  }, [index, scene.sound]);

  useEffect(() => {
    const onKey = (e) => {
      if (["ArrowRight", "ArrowDown", " ", "PageDown"].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(total - 1);
      } else if (e.key === "m" || e.key === "M") {
        toggleSound();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, toggleSound, total]);

  useEffect(() => {
    return () => soundRef.current?.stop();
  }, []);

  const progress = useSpring(index / Math.max(total - 1, 1), { stiffness: 80, damping: 20 });

  useEffect(() => {
    progress.set(index / Math.max(total - 1, 1));
  }, [index, progress, total]);

  const Current = scene.render;

  return (
    <main
      className="deck"
      onClick={() => {
        if (!scene.hold) next();
      }}
    >
      <motion.div className="progress" style={{ scaleX: progress }} />

      <AnimatePresence mode="wait" custom={scene.cut}>
        <motion.section
          key={index}
          className="slide"
          custom={scene.cut}
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Current />
        </motion.section>
      </AnimatePresence>

      <div className="vignette" />

      <button
        className="sound-toggle"
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
      >
        {soundOn ? "sound: on (M)" : "sound: off (M)"}
      </button>

      <nav className="controls" onClick={(e) => e.stopPropagation()}>
        <button onClick={prev} disabled={index === 0}>
          ← prev
        </button>
        <span className="counter">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button onClick={next} disabled={index === total - 1}>
          next →
        </button>
      </nav>
    </main>
  );
}
