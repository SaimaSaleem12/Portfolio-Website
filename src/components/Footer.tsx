import { navItems } from "@/data/portfolio";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/SaimaSaleem12",
    icon: (
      <path
        fillRule="evenodd"
        d="M12 2.75a9.25 9.25 0 0 0-2.93 18.03c.46.08.63-.2.63-.44v-1.62c-2.55.56-3.09-1.1-3.09-1.1-.42-1.07-1.02-1.35-1.02-1.35-.84-.57.06-.56.06-.56.93.07 1.42.96 1.42.96.82 1.4 2.15 1 2.67.76.08-.6.32-1 .58-1.23-2.04-.23-4.18-1.02-4.18-4.54 0-1 .36-1.82.95-2.46-.1-.24-.41-1.18.09-2.45 0 0 .78-.25 2.55.94A8.85 8.85 0 0 1 12 5.4c.79 0 1.57.1 2.31.31 1.77-1.2 2.55-.94 2.55-.94.5 1.27.19 2.21.1 2.45.59.64.94 1.46.94 2.46 0 3.53-2.15 4.3-4.2 4.53.33.29.63.85.63 1.71v2.42c0 .24.17.52.64.44A9.25 9.25 0 0 0 12 2.75Z"
        clipRule="evenodd"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saima-saleem-/",
    icon: (
      <path d="M6.94 8.86H3.96V20h2.98V8.86ZM5.45 4a1.73 1.73 0 1 0 0 3.46 1.73 1.73 0 0 0 0-3.46Zm7.03 4.86H9.62V20h2.98v-5.52c0-1.46.28-2.87 2.08-2.87 1.78 0 1.8 1.66 1.8 2.96V20h2.98v-6.12c0-3-1.6-5.3-4.2-5.3-1.25 0-2.1.69-2.45 1.34h-.04l-.29-1.06Z" />
    ),
  },
  {
    label: "Email",
    href: "mailto:saimasaleem7797@gmail.com",
    icon: (
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Zm2.5-.75a.75.75 0 0 0-.75.75v.3l7.25 4.53 7.25-4.53v-.3a.75.75 0 0 0-.75-.75h-13Zm13.75 3.1-6.85 4.28a.75.75 0 0 1-.8 0L4.75 9.85v6.65c0 .41.34.75.75.75h13c.41 0 .75-.34.75-.75V9.85Z" />
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink px-5 py-12 md:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="absolute left-1/2 top-0 -z-10 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/8 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-accent to-violetGlow font-display text-lg font-bold text-white shadow-glow">
                SS
              </span>
              <p className="font-display text-xl font-bold text-white">Saima Saleem</p>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              MERN Stack Developer building scalable, AI-ready web applications with clean
              interfaces and modern development practices.
            </p>
            {/* Social icons */}
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="max-w-xs rounded-[1.5rem] border border-accent/20 bg-accent/5 p-6">
            <p className="font-display text-lg font-bold text-white">
              Available for opportunities
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Open to internships, part-time roles, and freelance full-stack projects.
            </p>
            <a
              href="mailto:saimasaleem7797@gmail.com"
              className="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.25)] transition hover:-translate-y-0.5 hover:bg-sky-300"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Saima Saleem. All rights reserved.</p>
          <p>Built with Next.js · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
