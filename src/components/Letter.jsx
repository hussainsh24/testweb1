import { motion } from "motion/react";
import { easeOut, letterDelay, ornamentDelay } from "../motion.js";
import "../styles/ornaments.css";
import Waveform from "./ornaments/Waveform.jsx";
import Orbital from "./ornaments/Orbital.jsx";
import CircuitNetwork from "./ornaments/CircuitNetwork.jsx";
import Gear from "./ornaments/Gear.jsx";
import Rivets from "./ornaments/Rivets.jsx";

const ORNAMENTS = {
  waveform: Waveform,
  orbital: Orbital,
  circuit: CircuitNetwork,
  gear: Gear,
};

export default function Letter({ char, metal, ornament, rivets, index, reduced }) {
  const Ornament = ornament ? ORNAMENTS[ornament] : null;
  const showBlueGlow = ornament === "waveform" || ornament === "orbital";

  return (
    <motion.span
      className={`letter metal-${metal}`}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduced
          ? { duration: 0 }
          : { delay: letterDelay(index), duration: 0.85, ease: easeOut }
      }
    >
      {showBlueGlow && <span className="letter-glow" aria-hidden="true" />}
      {ornament === "waveform" && <span className="bar-mask" aria-hidden="true" />}
      <span className="glyph-wrap">
        <span className="glyph-shadow" aria-hidden="true">
          {char}
        </span>
        <span className="glyph">{char}</span>
      </span>
      {rivets && <Rivets />}
      {Ornament && (
        <motion.span
          className={`ornament ornament-${ornament}`}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            reduced
              ? { duration: 0 }
              : { delay: ornamentDelay(index), duration: 0.95, ease: easeOut }
          }
        >
          <Ornament reduced={reduced} />
        </motion.span>
      )}
    </motion.span>
  );
}
