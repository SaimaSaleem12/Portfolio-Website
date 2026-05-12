type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      {/* Eyebrow pill */}
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.35em] text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia" />
        {eyebrow}
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia" />
      </span>

      {/* Title with gradient underline */}
      <h2 className="relative inline-block font-display text-3xl font-black text-white md:text-5xl">
        {title}
        <span
          aria-hidden="true"
          className="absolute -bottom-2 left-1/2 h-0.5 w-2/3 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent via-fuchsia to-violetGlow opacity-70"
        />
      </h2>

      {description ? (
        <p className="mt-7 text-base leading-8 text-slate-300 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
