// Krishna's discus, drawn as line art: 108 blades, 24 spokes, a lotus hub.
// Sits fixed behind every page, turning slowly. Brighter on the home page.
const n = (v: number) => Number(v.toFixed(1));
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${n(r * Math.sin(a))} ${n(-r * Math.cos(a))}`;
};
const ring = (count: number, draw: (deg: number, step: number) => string) =>
  Array.from({ length: count }, (_, i) => draw((i * 360) / count, 360 / count)).join("");

const blades = ring(108, (d, s) => `M${at(272, d)}Q${at(284, d + s * 0.1)} ${at(300, d + s * 0.9)}L${at(272, d + s)}`);
const petals = ring(48, (d, s) => `M${at(226, d)}Q${at(240, d)} ${at(248, d + s / 2)}Q${at(240, d + s)} ${at(226, d + s)}`);
const spokes = ring(24, (d) => `M${at(84, d - 2.4)}L${at(150, d - 2.6)}L${at(212, d)}L${at(150, d + 2.6)}L${at(84, d + 2.4)}M${at(84, d)}L${at(212, d)}`);
const arches = ring(24, (d, s) => `M${at(212, d)}Q${at(186, d + s / 2)} ${at(212, d + s)}`);
const lotus = (count: number, r0: number, r1: number) =>
  ring(count, (d, s) => `M${at(r0, d)}Q${at((r0 + r1) / 2, d - s * 0.62)} ${at(r1, d)}Q${at((r0 + r1) / 2, d + s * 0.62)} ${at(r0, d)}`);
const beads = Array.from({ length: 72 }, (_, i) => at(260, i * 5).split(" "));

export default function Chakra() {
  return (
    <svg className="chakra" viewBox="-304 -304 608 608" aria-hidden="true" fill="none" stroke="currentColor">
      <path d={blades + petals + spokes + arches} />
      <path d={lotus(16, 34, 76) + lotus(8, 10, 40)} />
      {[272, 250, 226, 216, 212, 84, 78, 10].map((r) => (
        <circle key={r} r={r} />
      ))}
      {beads.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} />
      ))}
    </svg>
  );
}
