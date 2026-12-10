import { Label } from "@commons-ui/systems/label";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  /** Render the control with these props so label and messages are linked. */
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => React.ReactNode;
};

export function FormField({ id, label, error, hint, children }: FormFieldProps) {
  const messageId = error || hint ? `${id}-message` : undefined;
  return (
    <div className="grid gap-1">
      <Label htmlFor={id} className="text-[0.7rem] font-semibold tracking-wider uppercase">
        {label}
      </Label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": messageId })}
      {messageId && (
        <p id={messageId} className={error ? "text-xs text-destructive" : "text-xs text-muted-foreground"}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
