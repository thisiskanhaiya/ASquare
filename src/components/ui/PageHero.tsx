export function PageHero({ index, label, title, children }: { index: string; label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" aria-hidden />
      <div className="shell relative py-20 md:py-28">
        <p className="label mb-8"><span className="text-teal">{index} / </span>{label}</p>
        <h1 className="display max-w-5xl text-balance text-5xl leading-[1] md:text-7xl">{title}</h1>
        {children && <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-600">{children}</div>}
      </div>
    </header>
  );
}
