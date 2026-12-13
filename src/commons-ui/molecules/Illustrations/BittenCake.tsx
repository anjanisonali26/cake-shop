import { useId } from "react";

// Each circle is one bite out of the right side of the cake.
const BITES = [
  [128, 52, 17],
  [137, 76, 15],
  [117, 38, 13],
];
const CRUMBS = [
  [136, 108, 3],
  [147, 111, 2],
  [127, 113, 2],
];

/** A cake that someone is nibbling, for the "not found" page. */
export function BittenCake() {
  const mask = useId();
  return (
    <svg aria-hidden viewBox="0 0 170 125" className="w-56">
      <mask id={mask}>
        <rect width="170" height="125" fill="white" />
        {BITES.map(([x, y, r], index) => (
          <circle key={x} cx={x} cy={y} r={r} fill="black" className="bite" style={{ animationDelay: `${600 + index * 500}ms` }} />
        ))}
      </mask>
      <ellipse cx="80" cy="108" rx="68" ry="8" className="fill-muted" />
      <g mask={`url(#${mask})`}>
        <path d="M30 52 H130 V100 Q80 112 30 100 Z" fill="#c9a875" />
        <path d="M30 68 Q80 79 130 68 V76 Q80 87 30 76 Z" className="fill-maroon" />
        <ellipse cx="80" cy="52" rx="50" ry="13" fill="#fbf3e4" />
        {[52, 72, 92].map((x) => (
          <circle key={x} cx={x} cy="50" r="5" className="fill-maroon" />
        ))}
      </g>
      {CRUMBS.map(([x, y, r], index) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#c9a875" className="crumb" style={{ animationDelay: `${750 + index * 500}ms` }} />
      ))}
    </svg>
  );
}
