"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import { Input } from "@commons-ui/systems/input";

type PasswordInputProps = React.ComponentProps<typeof Input> & {
  onVisibleChange?: (visible: boolean) => void;
};

export function PasswordInput({ onVisibleChange, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div data-password className="relative">
      <Input {...props} type={visible ? "text" : "password"} />
      <button
        type="button"
        aria-label="Show password"
        aria-pressed={visible}
        onClick={() => {
          setVisible(!visible);
          onVisibleChange?.(!visible);
        }}
        className="absolute top-1/2 right-0 -translate-y-1/2 rounded-sm p-1 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {visible ? <EyeIcon className="size-4" /> : <EyeOffIcon className="size-4" />}
      </button>
    </div>
  );
}
