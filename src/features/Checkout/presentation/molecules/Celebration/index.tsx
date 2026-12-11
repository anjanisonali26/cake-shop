const COLORS = ["#e0a93b", "#a8324f", "#3d4a1e", "#f3d9b1", "#5f1d22"];

// Positions come from the index, so the burst needs no randomness in render.
const PIECES = Array.from({ length: 36 }, (_, index) => {
  const angle = (index / 36) * Math.PI * 2;
  const distance = 70 + ((index * 37) % 90);
  return {
    color: COLORS[index % COLORS.length],
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance * 0.7),
    turn: (index * 67) % 360,
    delay: (index % 6) * 40,
    round: index % 3 === 0,
  };
});

/** A check mark that draws itself inside a burst of sprinkles. */
export function Celebration() {
  return (
    <div aria-hidden className="relative grid size-20 place-items-center">
      {PIECES.map((piece, index) => (
        <span
          key={index}
          className="absolute top-1/2 left-1/2 opacity-0 motion-safe:animate-[sprinkle_1300ms_cubic-bezier(0.2,0.6,0.35,1)_forwards]"
          style={{
            width: piece.round ? 7 : 4,
            height: piece.round ? 7 : 11,
            borderRadius: 9,
            background: piece.color,
            animationDelay: `${450 + piece.delay}ms`,
            "--x": `${piece.x}px`,
            "--y": `${piece.y}px`,
            "--turn": `${piece.turn}deg`,
          } as React.CSSProperties}
        />
      ))}
      <svg viewBox="0 0 80 80" className="size-20 animate-in duration-500 zoom-in-50 motion-reduce:animate-none">
        <circle cx="40" cy="40" r="38" className="fill-primary" />
        <path
          d="M23 41l12 12 23-25"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          className="[stroke-dasharray:1] motion-safe:animate-[draw_500ms_300ms_ease-out_both]"
        />
      </svg>
    </div>
  );
}
