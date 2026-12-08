import { motion, useTime, useTransform } from "motion/react";

function Electron({ cx, cy, rx, ry, duration, reduced }) {
  const time = useTime();
  const x = useTransform(time, (t) => {
    const theta = reduced ? -0.6 : (t / duration) * Math.PI * 2;
    return cx + Math.cos(theta) * rx;
  });
  const y = useTransform(time, (t) => {
    const theta = reduced ? -0.6 : (t / duration) * Math.PI * 2;
    return cy + Math.sin(theta) * ry;
  });

  return (
    <>
      <motion.circle cx={x} cy={y} r="3.4" fill="#0597d3" opacity="0.45" />
      <motion.circle cx={x} cy={y} r="1.7" fill="#f3fbff" />
    </>
  );
}

function Nucleus({ reduced }) {
  const pulse = reduced
    ? { scale: 1, opacity: 0.9 }
    : { scale: [1, 1.22, 1], opacity: [0.75, 1, 0.75] };

  return (
    <>
      <motion.circle
        cx="50"
        cy="50"
        r="6.5"
        fill="#0597d3"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={reduced ? { scale: 1, opacity: 0.28 } : { scale: [1, 1.35, 1], opacity: [0.16, 0.38, 0.16] }}
        transition={reduced ? { duration: 0 } : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="3.1"
        fill="#8adfff"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={pulse}
        transition={reduced ? { duration: 0 } : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="50" cy="50" r="1.25" fill="#f7fcff" />
    </>
  );
}

function Ring({ rx, ry, tilt, stroke, width = 0.85 }) {
  return (
    <g transform={`rotate(${tilt} 50 50)`}>
      <ellipse
        cx="50"
        cy="50"
        rx={rx}
        ry={ry}
        fill="none"
        stroke={stroke}
        strokeWidth={width}
      />
    </g>
  );
}

export default function Orbital({ reduced }) {
  return (
    <span className="orbital-stack">
      <svg className="orbit-layer orbit-spin orbit-a" viewBox="0 0 100 100" aria-hidden="true">
        <Ring rx="37" ry="13" tilt="24" stroke="rgba(214, 176, 106, 0.85)" />
      </svg>
      <svg className="orbit-layer orbit-spin orbit-b" viewBox="0 0 100 100" aria-hidden="true">
        <g transform="rotate(-38 50 50)">
          <ellipse cx="50" cy="50" rx="32" ry="13.5" fill="none" stroke="#9ee4ff" strokeWidth="0.95" />
          <Electron cx={50} cy={50} rx={32} ry={13.5} duration={7800} reduced={reduced} />
        </g>
      </svg>
      <svg className="orbit-layer orbit-spin orbit-c" viewBox="0 0 100 100" aria-hidden="true">
        <Ring rx="27" ry="15" tilt="66" stroke="rgba(214, 176, 106, 0.45)" width="0.7" />
      </svg>
      <svg className="orbit-layer" viewBox="0 0 100 100" aria-hidden="true">
        <Nucleus reduced={reduced} />
      </svg>
    </span>
  );
}
