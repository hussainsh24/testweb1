import Background from "./Background.jsx";
import Wordmark from "./Wordmark.jsx";
import YearMark from "./YearMark.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import "../styles/hero.css";

/**
 * The reference file is a single flattened image. Nothing in it can be
 * animated on its own, so the hero is rebuilt in layers:
 * background schematics, metallic Cinzel letterforms, then four SVG
 * mechanisms (waveform, gear, orbital, circuit) sitting on E, C, O, and N.
 * Cinzel is an inscriptional serif, not a trace of the engraved outlines.
 */
export default function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className={reduced ? "hero is-reduced" : "hero"} aria-label="IEEE TECHITHON 2027">
      <Background reduced={reduced} />
      <div className="hero-stage">
        <Wordmark reduced={reduced} />
        <YearMark reduced={reduced} />
      </div>
    </section>
  );
}
