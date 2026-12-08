import { motion, useTime, useTransform } from "motion/react";
import { pointAlong } from "../../utils/paths.js";

const TRACES = [
  "M74 8 H92 V34 H60",
  "M92 34 V66 H46",
  "M92 66 V98 H68 V126 H88",
  "M60 34 V50 H82",
  "M68 98 H44 V116",
];

const NODES = [
  { x: 92, y: 8, delay: "0s" },
  { x: 92, y: 34, delay: "0.5s" },
  { x: 60, y: 34, delay: "1s" },
  { x: 46, y: 66, delay: "1.5s" },
  { x: 92, y: 66, delay: "2s" },
  { x: 68, y: 98, delay: "2.5s" },
  { x: 88, y: 126, delay: "3s" },
  { x: 44, y: 116, delay: "3.5s" },
];

const SPINE = [
  { x: 92, y: 8 },
  { x: 92, y: 34 },
  { x: 92, y: 66 },
  { x: 92, y: 98 },
  { x: 68, y: 98 },
  { x: 68, y: 126 },
  { x: 88, y: 126 },
];

const BRANCH = [
  { x: 92, y: 34 },
  { x: 60, y: 34 },
  { x: 60, y: 50 },
  { x: 82, y: 50 },
];

function Signal({ points, duration, reduced, phase = 0 }) {
  const time = useTime();
  const place = (t) => {
    const progress = reduced ? 0.2 : ((t + phase) % duration) / duration;
    return pointAlong(points, progress);
  };
  const x = useTransform(time, (t) => place(t).x);
  const y = useTransform(time, (t) => place(t).y);

  return (
    <>
      <motion.circle cx={x} cy={y} r="3.2" fill="#0597d3" opacity="0.4" />
      <motion.circle cx={x} cy={y} r="1.45" fill="#f4fbff" />
    </>
  );
}

export default function CircuitNetwork({ reduced }) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden="true">
      {TRACES.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="rgba(214, 176, 106, 0.72)"
          strokeWidth="0.85"
          strokeLinejoin="miter"
        />
      ))}
      {NODES.map((node) => (
        <circle
          key={`${node.x}-${node.y}`}
          className="circuit-node"
          cx={node.x}
          cy={node.y}
          r="1.7"
          fill="#b9ecff"
          style={{ animationDelay: node.delay }}
        />
      ))}
      <Signal points={SPINE} duration={3600} reduced={reduced} />
      <Signal points={BRANCH} duration={2800} reduced={reduced} phase={600} />
    </svg>
  );
}
