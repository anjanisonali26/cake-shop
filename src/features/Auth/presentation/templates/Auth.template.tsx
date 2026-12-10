export function AuthTemplate({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto grid w-full max-w-md animate-in gap-3 px-4 pt-4 pb-14 fade-in slide-in-from-bottom-4">{children}</div>;
}

export function AuthCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="bg-card p-6">
      <h2 className="text-base font-bold uppercase">{title}</h2>
      <p className="mt-1 mb-5 text-xs text-muted-foreground">{description}</p>
      {children}
    </section>
  );
}
