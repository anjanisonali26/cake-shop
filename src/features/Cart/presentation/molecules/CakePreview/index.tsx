import { wrapWording } from "@features/Cart/domain/cake.preview";

const SPRINKLES = [
  [66, 92, "#e0a93b"], [88, 113, "#a8324f"], [118, 122, "#6b7a45"], [150, 126, "#e0a93b"],
  [186, 125, "#a8324f"], [214, 119, "#6b7a45"], [242, 108, "#e0a93b"], [256, 90, "#a8324f"],
] as const;

/** A drawing of the cake that writes the wording as it is typed. */
export function CakePreview({ wording }: { wording: string }) {
  const lines = wrapWording(wording);
  const top = 90 - (lines.length - 1) * 10;

  return (
    // Decorative: the text box already holds the same words.
    <svg aria-hidden viewBox="0 0 320 210" className="mx-auto mt-3 w-full max-w-xs animate-in duration-500 fade-in zoom-in-90 motion-reduce:animate-none">
      <ellipse cx="160" cy="178" rx="148" ry="24" fill="#e4e2d8" />
      <path d="M40 88v66c0 24 54 42 120 42s120-18 120-42V88" fill="#f3d9b1" />
      <path d="M40 126c0 24 54 42 120 42s120-18 120-42" fill="none" stroke="#5f1d22" strokeWidth="7" />
      <path d="M40 88v18q10 18 20 2t20 12q10 20 20 4t22 8q12 18 22 2t24 6q12 14 22-2t22 0q10 12 20-6t22-2q10 10 16-8t10-16V88" fill="#fffdf6" />
      <ellipse cx="160" cy="88" rx="120" ry="44" fill="#fffdf6" stroke="#efe6d2" strokeWidth="2" />

      <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-[flicker_1.4s_ease-in-out_infinite]">
        <path d="M160 10c7 9 7 17 0 21-7-4-7-12 0-21Z" fill="#e0a93b" />
      </g>
      <rect x="156.5" y="32" width="7" height="24" rx="2" fill="#3d4a1e" />

      {SPRINKLES.map(([x, y, color]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill={color} />
      ))}

      <g className="fill-maroon font-serif text-[19px] font-bold italic" textAnchor="middle">
        {lines.length === 0 ? (
          <text x="160" y="94" className="fill-muted-foreground text-[13px] font-normal">Your words here</text>
        ) : (
          lines.map((line, index) => (
            <text key={index} x="160" y={top + index * 21}>{line}</text>
          ))
        )}
      </g>
    </svg>
  );
}
