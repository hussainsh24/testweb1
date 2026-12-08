/** Shared timing so the opening reads as one gesture, not separate effects. */
export const easeOut = [0.16, 1, 0.3, 1];

export function letterDelay(index) {
  return 0.48 + index * 0.045;
}

export function ornamentDelay(index) {
  return letterDelay(index) + 0.72;
}

export const YEAR_DELAY = 2.12;
