import type { MascotPose } from "./useMascot";

const MOVE = "transition-transform duration-300 ease-out motion-reduce:transition-none";
const EYES = [45, 75];

// Where each hand sits, relative to the eye it can cover.
const HANDS: Record<MascotPose, [string, string]> = {
  idle: ["translate(-22px, 22px)", "translate(22px, 22px)"],
  watch: ["translate(-22px, 22px)", "translate(22px, 22px)"],
  cover: ["translate(0, 0)", "translate(0, 0)"],
  peek: ["translate(0, 0)", "translate(10px, 20px)"],
};

/** A little cake that watches you type and looks away from your password. */
export function CakeMascot({ pose, gaze }: { pose: MascotPose; gaze: number }) {
  const look = pose === "watch" ? `translate(${gaze * 3}px, 2px)` : "translate(0, 0)";

  return (
    <svg aria-hidden viewBox="0 0 120 100" data-pose={pose} className="mx-auto mb-3 w-28">
      <ellipse cx="60" cy="94" rx="50" ry="5" className="fill-muted" />
      <rect x="22" y="32" width="76" height="60" rx="8" fill="#c9a875" />
      <path d="M22 40 Q22 32 30 32 H90 Q98 32 98 40 V44 Q91 54 84 44 Q76 52 68 44 Q60 55 52 44 Q44 52 36 44 Q29 54 22 44 Z" fill="#fbf3e4" />
      <path d="M60 22 Q63 12 71 10" fill="none" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="27" r="7" className="fill-maroon" />
      {EYES.map((x) => (
        <g key={x}>
          <circle cx={x} cy="63" r="7" fill="white" />
          <circle cx={x} cy="63" r="3.5" className={`fill-foreground ${MOVE}`} style={{ transform: look }} />
        </g>
      ))}
      <path d="M53 76 Q60 82 67 76" fill="none" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />
      {[33, 87].map((x) => (
        <circle key={x} cx={x} cy="74" r="4" className="fill-maroon opacity-25" />
      ))}
      {EYES.map((x, index) => (
        <circle key={x} cx={x} cy="63" r="11" fill="#e4cfa6" stroke="#a8844f" strokeWidth="2" className={MOVE} style={{ transform: HANDS[pose][index] }} />
      ))}
    </svg>
  );
}
