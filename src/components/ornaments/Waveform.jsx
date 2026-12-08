import { motion } from "motion/react";
import { sinePath } from "../../utils/paths.js";

const PERIOD = 64;
const VIEW_W = 128;
const VIEW_H = 36;
const MID = 18;
const AMP = 8.5;
const PATH_W = PERIOD * 3;

const primary = sinePath({
  width: PATH_W,
  amplitude: AMP,
  midY: MID,
  cycles: 3,
});

const harmonic = sinePath({
  width: PATH_W,
  amplitude: AMP * 0.45,
  midY: MID,
  cycles: 6,
});

export default function Waveform({ reduced }) {
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden="true">
      <motion.g
        animate={reduced ? { x: 0 } : { x: [0, -PERIOD] }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 2.4, repeat: Infinity, ease: "linear" }
        }
      >
        <path
          d={harmonic}
          fill="none"
          stroke="rgba(5, 151, 211, 0.4)"
          strokeWidth="0.8"
        />
        <path
          d={primary}
          fill="none"
          stroke="#c8f1ff"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[0, 1, 2].map((cycle) => (
          <circle
            key={cycle}
            cx={PERIOD * (cycle + 0.25)}
            cy={MID - AMP}
            r="1.55"
            fill="#f4fbff"
          />
        ))}
      </motion.g>
    </svg>
  );
}
