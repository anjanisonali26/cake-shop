type EmptyStateProps = {
  icon?: React.ReactNode;
  /** An illustration shown instead of the round icon. */
  art?: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function EmptyState({ icon, art, title, description, children }: EmptyStateProps) {
  return (
    <div className="flex animate-in flex-col items-center gap-3 px-4 py-16 text-center fade-in">
      {art ?? (
        <span aria-hidden className="grid size-14 place-items-center rounded-full bg-accent text-primary">
          {icon}
        </span>
      )}
      <h2 className="text-base font-bold tracking-wide uppercase">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}
