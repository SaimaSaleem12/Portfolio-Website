import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_0_50px_rgba(56,189,248,0.12)]">
      {/* Top inset glow on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Header gradient banner */}
      <div className={`relative h-52 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-slate-950/25" />
        {/* Decorative circle */}
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-black/20 blur-xl" />

        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex flex-wrap gap-2">
            {project.categories.slice(0, 2).map((category) => (
              <span
                key={category}
                className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
              >
                {category}
              </span>
            ))}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Featured Project
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white drop-shadow-lg">
              {project.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-5 p-6">
        <p className="leading-7 text-slate-300">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Key features */}
        <ul className="space-y-2.5 text-sm text-slate-300">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                fill="currentColor"
              >
                <path d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm3.47 4.47a.75.75 0 0 0-1.06 0L7 8.88 5.59 7.47a.75.75 0 1 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4a.75.75 0 0 0 0-1.06Z" />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="mt-auto pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M12 2.75a9.25 9.25 0 0 0-2.93 18.03c.46.08.63-.2.63-.44v-1.62c-2.55.56-3.09-1.1-3.09-1.1-.42-1.07-1.02-1.35-1.02-1.35-.84-.57.06-.56.06-.56.93.07 1.42.96 1.42.96.82 1.4 2.15 1 2.67.76.08-.6.32-1 .58-1.23-2.04-.23-4.18-1.02-4.18-4.54 0-1 .36-1.82.95-2.46-.1-.24-.41-1.18.09-2.45 0 0 .78-.25 2.55.94A8.85 8.85 0 0 1 12 5.4c.79 0 1.57.1 2.31.31 1.77-1.2 2.55-.94 2.55-.94.5 1.27.19 2.21.1 2.45.59.64.94 1.46.94 2.46 0 3.53-2.15 4.3-4.2 4.53.33.29.63.85.63 1.71v2.42c0 .24.17.52.64.44A9.25 9.25 0 0 0 12 2.75Z"
                clipRule="evenodd"
              />
            </svg>
            View on GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
