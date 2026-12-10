export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif text-xl font-bold tracking-[0.15em] ${className}`}>
      <span aria-hidden>·U·N·I·O·N·</span>
      <span className="sr-only">Union Bakery</span>
    </span>
  );
}
