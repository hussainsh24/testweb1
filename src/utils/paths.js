/** Trapezoid teeth around a hub. Returns one closed outline. */
export function gearPath(cx, cy, teeth, tipR, rootR) {
  const slice = (Math.PI * 2) / teeth;
  let d = "";

  for (let i = 0; i < teeth; i += 1) {
    const a = i * slice - Math.PI / 2;
    const rings = [
      [0.1, rootR],
      [0.26, rootR],
      [0.34, tipR],
      [0.66, tipR],
      [0.74, rootR],
      [1, rootR],
    ];

    rings.forEach(([step, radius], index) => {
      const angle = a + slice * step;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      const command = i === 0 && index === 0 ? "M" : "L";
      d += `${command}${x.toFixed(2)} ${y.toFixed(2)}`;
    });
  }

  return `${d}Z`;
}

/** One seamless period is `period` units wide. Draw `cycles` of them. */
export function sinePath({ width, amplitude, midY, cycles }) {
  const steps = Math.ceil(cycles * 32);
  let d = "";

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = t * width;
    const y = midY - Math.sin(t * cycles * Math.PI * 2) * amplitude;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }

  return d;
}

export function pointAlong(points, t) {
  const lengths = [];
  let total = 0;

  for (let i = 0; i < points.length - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const length = Math.hypot(dx, dy);
    lengths.push(length);
    total += length;
  }

  const wrapped = ((t % 1) + 1) % 1;
  let remaining = wrapped * total;

  for (let i = 0; i < lengths.length; i += 1) {
    if (remaining <= lengths[i]) {
      const u = lengths[i] === 0 ? 0 : remaining / lengths[i];
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * u,
        y: points[i].y + (points[i + 1].y - points[i].y) * u,
      };
    }
    remaining -= lengths[i];
  }

  return points[points.length - 1];
}
