export function ProductBadge({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`bg-primary px-2 py-1 text-[0.6rem] font-bold tracking-wider text-primary-foreground uppercase ${className}`}>
      {children}
    </span>
  );
}
