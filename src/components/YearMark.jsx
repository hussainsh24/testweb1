import { motion } from "motion/react";
import { YEAR_DELAY, easeOut } from "../motion.js";

export default function YearMark({ reduced }) {
  return (
    <motion.div
      className="year-row"
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, clipPath: "inset(0% 46% 0% 46%)" }}
      animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
      transition={
        reduced
          ? { duration: 0 }
          : { delay: YEAR_DELAY, duration: 1.15, ease: easeOut }
      }
    >
      <span className="rule rule-left">
        <i className="node node-outer" />
        <i className="node node-inner" />
      </span>
      <motion.span
        className="year-num"
        initial={reduced ? false : { backgroundPosition: "120% 0" }}
        animate={{ backgroundPosition: "0% 0" }}
        transition={
          reduced
            ? { duration: 0 }
            : { delay: YEAR_DELAY, duration: 1.35, ease: "easeOut" }
        }
      >
        2027
      </motion.span>
      <span className="rule rule-right">
        <i className="node node-inner" />
        <i className="node node-outer" />
      </span>
    </motion.div>
  );
}
