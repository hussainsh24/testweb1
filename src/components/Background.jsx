import { motion } from "motion/react";
import { gearPath } from "../utils/paths.js";
import "../styles/background.css";

const PARTICLES = [
  { left: "7%", top: "18%", size: "2px", delay: "0s", duration: "17s", color: "#9ec8de" },
  { left: "16%", top: "72%", size: "1.5px", delay: "3s", duration: "21s", color: "#d4b06a" },
  { left: "24%", top: "30%", size: "2px", delay: "1.2s", duration: "19s", color: "#7eb0cc" },
  { left: "33%", top: "84%", size: "1.5px", delay: "6s", duration: "23s", color: "#c8d6e2" },
  { left: "41%", top: "14%", size: "2px", delay: "2.4s", duration: "18s", color: "#8fb4c8" },
  { left: "52%", top: "78%", size: "1.5px", delay: "4s", duration: "20s", color: "#e0c48a" },
  { left: "61%", top: "22%", size: "2px", delay: "1s", duration: "22s", color: "#9ec8de" },
  { left: "69%", top: "64%", size: "1.5px", delay: "5s", duration: "16s", color: "#7eb0cc" },
  { left: "76%", top: "36%", size: "2px", delay: "2s", duration: "24s", color: "#d4b06a" },
  { left: "84%", top: "16%", size: "1.5px", delay: "7s", duration: "19s", color: "#c8d6e2" },
  { left: "90%", top: "70%", size: "2px", delay: "0.6s", duration: "21s", color: "#8fb4c8" },
  { left: "12%", top: "48%", size: "1.5px", delay: "8s", duration: "18s", color: "#9ec8de" },
  { left: "48%", top: "40%", size: "1.5px", delay: "3.5s", duration: "26s", color: "#d4b06a" },
  { left: "58%", top: "88%", size: "2px", delay: "1.8s", duration: "20s", color: "#7eb0cc" },
];

function ticks(count, innerRadius, outerRadius) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const inner = index % 6 === 0 ? innerRadius : innerRadius + 10;
    return (
      <line
        key={index}
        x1={200 + Math.cos(angle) * inner}
        y1={200 + Math.sin(angle) * inner}
        x2={200 + Math.cos(angle) * outerRadius}
        y2={200 + Math.sin(angle) * outerRadius}
      />
    );
  });
}

function CornerDraft() {
  return (
    <>
      <circle cx="200" cy="200" r="178" />
      <circle cx="200" cy="200" r="136" />
      <circle cx="200" cy="200" r="86" />
      <circle cx="200" cy="200" r="3" />
      <path d="M200 16 V384 M16 200 H384" />
      <rect x="118" y="118" width="164" height="164" />
      {ticks(36, 148, 174)}
    </>
  );
}

export default function Background({ reduced }) {
  return (
    <motion.div
      className="backdrop"
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 1.4, ease: "easeOut" }}
    >
      <div className="grid" />
      <div className="spotlight" />
      <svg className="draft draft-center" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="168" />
        <circle cx="200" cy="200" r="118" />
        <circle cx="200" cy="200" r="62" />
        <path d="M200 28 V372 M28 200 H372" />
        {ticks(24, 150, 168)}
      </svg>
      <svg className="draft draft-left" viewBox="0 0 400 400">
        <CornerDraft />
      </svg>
      <svg className="draft draft-right" viewBox="0 0 400 400">
        <CornerDraft />
      </svg>
      <svg className="draft draft-gear" viewBox="0 0 48 48">
        <path d={gearPath(24, 24, 16, 21, 16.5)} />
        <circle cx="24" cy="24" r="7" />
        <circle cx="24" cy="24" r="2" />
      </svg>
      {PARTICLES.map((particle) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="particle"
          style={{
            left: particle.left,
            top: particle.top,
            "--size": particle.size,
            "--delay": particle.delay,
            "--duration": particle.duration,
            "--color": particle.color,
          }}
        />
      ))}
      {!reduced && <div className="scan" />}
      <div className="vignette" />
      <div className="grain" />
    </motion.div>
  );
}
