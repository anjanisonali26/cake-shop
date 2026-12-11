import { CircleMinusIcon, CirclePlusIcon } from "lucide-react";

import { Button } from "@commons-ui/systems/button";
import { MAX_QUANTITY } from "@features/Cart/domain/cart.utils";

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  /** What is being counted, for screen readers */
  label: string;
  disabled?: boolean;
};

export function QuantityStepper({ value, onChange, label, disabled }: QuantityStepperProps) {
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Decrease quantity"
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <CircleMinusIcon className="size-5" />
      </Button>
      <output aria-live="polite" className="w-7 overflow-hidden text-center text-sm font-semibold tabular-nums">
        {/* The new key replays the roll on every change. */}
        <span key={value} className="block animate-in duration-200 fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          {value}
        </span>
      </output>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Increase quantity"
        disabled={disabled || value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        <CirclePlusIcon className="size-5" />
      </Button>
    </div>
  );
}
