/** A cake box that opens to show there is nothing inside. */
export function EmptyBox() {
  return (
    <svg aria-hidden viewBox="0 0 160 130" className="w-40 overflow-visible">
      <ellipse cx="80" cy="118" rx="56" ry="6" className="fill-muted" />
      {/* Inside of the box */}
      <path d="M32 66 L48 52 H112 L128 66 Z" className="fill-primary" />
      <g className="box-lid">
        <path d="M48 52 L38 20 H122 L112 52 Z" fill="#d9bd8f" />
        <text x="80" y="40" textAnchor="middle" className="fill-primary font-serif text-[11px] font-bold tracking-[0.2em]">
          UNION
        </text>
      </g>
      <path d="M32 66 H128 V116 H32 Z" fill="#c9a875" />
      <path d="M74 66 H86 V116 H74 Z" className="fill-maroon" />
      {[
        [24, 40],
        [138, 34],
        [130, 12],
      ].map(([x, y], index) => (
        <path
          key={x}
          d={`M${x} ${y - 6} V${y + 6} M${x - 6} ${y} H${x + 6}`}
          className="twinkle stroke-progress"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDelay: `${index * 400}ms` }}
        />
      ))}
    </svg>
  );
}
