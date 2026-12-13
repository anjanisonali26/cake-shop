import { TruckIcon } from "lucide-react";

import { cn } from "@commons/utils/cn";

const STEPS = ["Cart", "Delivery", "Done"];

/** Shows where the shopper is. A delivery truck drives to the current step. */
export function CheckoutSteps({ step }: { step: 0 | 1 | 2 }) {
  return (
    <div className="relative mx-4 mb-4">
      {/* The road runs from the middle of the first column to the middle of the last. */}
      <div aria-hidden className="relative h-6">
        <span className="absolute inset-x-[16.667%] bottom-0 h-0.5 bg-border">
          <span
            className="block h-full origin-left bg-primary transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${step / 2})` }}
          />
        </span>
        <span
          className="absolute bottom-1 left-[calc(16.667%+var(--step)*33.333%)] -translate-x-1/2 text-primary transition-[left] duration-700 ease-in-out motion-reduce:transition-none starting:left-[16.667%]"
          style={{ "--step": step } as React.CSSProperties}
        >
          <TruckIcon className="size-5" />
        </span>
      </div>
      <ol aria-label="Checkout progress" className="mt-1 grid grid-cols-3 text-center text-[0.65rem] font-bold tracking-wider uppercase">
        {STEPS.map((label, index) => (
          <li
            key={label}
            aria-current={index === step ? "step" : undefined}
            className={cn("transition-colors", index <= step ? "text-primary" : "text-muted-foreground")}
          >
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}
