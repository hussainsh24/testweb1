/**
 * IEEE and TECHITHON stay on one line.
 * Ornaments are only the four mechanisms called for in the brief:
 * the E in TECHITHON, then C, O, and N.
 * Metals echo the reference: warmer brass through the middle,
 * cooler steel on the opening I, the second T, and the closing N.
 */
export const WORDS = [
  {
    id: "ieee",
    letters: [
      { char: "I", metal: "steel", rivets: true },
      { char: "E", metal: "brass" },
      { char: "E", metal: "brass" },
      { char: "E", metal: "brass" },
    ],
  },
  {
    id: "techithon",
    letters: [
      { char: "T", metal: "brass", rivets: true },
      { char: "E", metal: "brass", ornament: "waveform" },
      { char: "C", metal: "brass", ornament: "gear" },
      { char: "H", metal: "brass" },
      { char: "I", metal: "brass", rivets: true },
      { char: "T", metal: "steel", rivets: true },
      { char: "H", metal: "pewter" },
      { char: "O", metal: "brass", ornament: "orbital" },
      { char: "N", metal: "steel", ornament: "circuit" },
    ],
  },
];
