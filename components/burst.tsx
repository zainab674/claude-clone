/** Original mark — 11 tapered rays at uneven radii. Evokes the real one
 *  without being it. Inherits colour from `currentColor`. */
const RAYS = [46, 33, 43, 30, 46, 36, 42, 31, 45, 34, 40];

export function Burst({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={className} aria-hidden>
      {RAYS.map((r, i) => (
        <path key={i} fill="currentColor" transform={`rotate(${(i * 360) / RAYS.length})`}
          d={`M0 0 L${r * 0.062} ${-r * 0.4} L0 ${-r} L${-r * 0.062} ${-r * 0.4} Z`} />
      ))}
    </svg>
  );
}
