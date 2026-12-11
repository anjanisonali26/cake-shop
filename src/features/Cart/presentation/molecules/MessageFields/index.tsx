"use client";

import { useState } from "react";

import { Checkbox } from "@commons-ui/systems/checkbox";
import { Textarea } from "@commons-ui/systems/textarea";
import { MESSAGE_LIMIT, type CartMessages } from "@features/Cart/domain/cart.utils";
import { CakePreview } from "../CakePreview";
import { GreetingCardPreview } from "../GreetingCardPreview";

const FIELDS = [
  { name: "cakeWording", label: "Add cake wording", placeholder: "Happy Birthday!" },
  { name: "greetingWording", label: "Add greeting card", placeholder: "Write your message" },
] as const;

type MessageFieldsProps = {
  idPrefix: string;
  value: CartMessages;
  onChange: (value: CartMessages) => void;
};

/** Each message has a checkbox that reveals its text box. */
export function MessageFields({ idPrefix, value, onChange }: MessageFieldsProps) {
  const [checked, setChecked] = useState({
    cakeWording: !!value.cakeWording,
    greetingWording: !!value.greetingWording,
  });

  return (
    <div>
      {FIELDS.map(({ name, label, placeholder }) => {
        const id = `${idPrefix}-${name}`;
        const on = checked[name] || !!value[name];
        return (
          <div key={name} className="border-b py-3">
            <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-4">
              <span>
                <span className="block text-xs font-bold tracking-wider uppercase">{label}</span>
                <span id={`${id}-hint`} className="block font-serif text-xs text-muted-foreground italic">
                  Optional · max. {MESSAGE_LIMIT[name]} characters
                </span>
              </span>
              <Checkbox
                id={id}
                checked={on}
                onCheckedChange={(next) => {
                  setChecked((current) => ({ ...current, [name]: next }));
                  if (!next) onChange({ ...value, [name]: "" });
                }}
              />
            </label>
            {on && (
              <Textarea
                aria-label={label.replace("Add ", "")}
                aria-describedby={`${id}-hint`}
                className="mt-2 animate-in bg-card fade-in slide-in-from-top-1"
                maxLength={MESSAGE_LIMIT[name]}
                placeholder={placeholder}
                value={value[name]}
                onChange={(event) => onChange({ ...value, [name]: event.target.value })}
              />
            )}
            {on && name === "cakeWording" && <CakePreview wording={value.cakeWording} />}
            {on && name === "greetingWording" && <GreetingCardPreview message={value.greetingWording} />}
          </div>
        );
      })}
    </div>
  );
}
