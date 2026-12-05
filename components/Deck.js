"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { slides } from "./slides";
import { startDrone } from "./drone";

export default function Deck() {
  const [index, setIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const droneRef = useRef(null);
  const total = slides.length;

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const toggleSound = useCallback(() => {
    if (droneRef.current) {
      droneRef.current.stop();
      droneRef.current = null;
      setSoundOn(false);
    } else {
      droneRef.current = startDrone();
      setSoundOn(true);
    }
  }, []);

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
    return () => droneRef.current?.stop();
  }, []);

  const progress = useSpring(index / Math.max(total - 1, 1), { stiffness: 80, damping: 20 });

  useEffect(() => {
    progress.set(index / Math.max(total - 1, 1));
  }, [index, progress, total]);

  const Current = slides[index];

  return (
    <main className="deck" onClick={next}>
      <motion.div className="progress" style={{ scaleX: progress }} />

      <AnimatePresence mode="wait">
        <motion.section
          key={index}
          className="slide"
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8 }}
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
