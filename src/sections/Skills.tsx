"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

const skillMeta = {
  Frontend: {
    label: "Frontend Development",
    position: "lg:col-start-1 lg:row-start-1",
    icon: (
      <path d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v12.5A2.75 2.75 0 0 1 17.25 21H6.75A2.75 2.75 0 0 1 4 18.25V5.75Zm1.5 3.75v8.75c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25V9.5h-13Zm13-1.5V5.75c0-.69-.56-1.25-1.25-1.25H6.75c-.69 0-1.25.56-1.25 1.25V8h13Z" />
    )
  },
  Backend: {
    label: "Backend Development",
    position: "lg:col-start-3 lg:row-start-1",
    icon: (
      <path d="M12 3.25c-4.14 0-7.5 1.46-7.5 3.25v11c0 1.79 3.36 3.25 7.5 3.25s7.5-1.46 7.5-3.25v-11c0-1.79-3.36-3.25-7.5-3.25Zm0 1.5c3.83 0 6 1.28 6 1.75s-2.17 1.75-6 1.75-6-1.28-6-1.75 2.17-1.75 6-1.75Zm6 12.75c0 .47-2.17 1.75-6 1.75s-6-1.28-6-1.75v-2.14c1.32.84 3.5 1.39 6 1.39s4.68-.55 6-1.39v2.14Zm0-4c0 .47-2.17 1.75-6 1.75s-6-1.28-6-1.75v-2.14c1.32.84 3.5 1.39 6 1.39s4.68-.55 6-1.39v2.14Zm-6-2.25c-3.83 0-6-1.28-6-1.75V8.36c1.32.84 3.5 1.39 6 1.39s4.68-.55 6-1.39V9.5c0 .47-2.17 1.75-6 1.75Z" />
    )
  },
  Database: {
    label: "Database & Cloud",
    position: "lg:col-start-1 lg:row-start-3",
    icon: (
      <path d="M12 2.75c-3.73 0-6.75 1.45-6.75 3.25v12c0 1.8 3.02 3.25 6.75 3.25s6.75-1.45 6.75-3.25V6c0-1.8-3.02-3.25-6.75-3.25Zm0 1.5c3.24 0 5.25 1.06 5.25 1.75S15.24 7.75 12 7.75 6.75 6.69 6.75 6 8.76 4.25 12 4.25Zm5.25 13.75c0 .69-2.01 1.75-5.25 1.75S6.75 18.69 6.75 18v-2.02c1.2.77 3.09 1.27 5.25 1.27s4.05-.5 5.25-1.27V18Zm0-4c0 .69-2.01 1.75-5.25 1.75S6.75 14.69 6.75 14v-2.02c1.2.77 3.09 1.27 5.25 1.27s4.05-.5 5.25-1.27V14Zm-5.25-2.25c-3.24 0-5.25-1.06-5.25-1.75V7.98c1.2.77 3.09 1.27 5.25 1.27s4.05-.5 5.25-1.27V10c0 .69-2.01 1.75-5.25 1.75Z" />
    )
  },
  Tools: {
    label: "Tools & AI APIs",
    position: "lg:col-start-3 lg:row-start-3",
    icon: (
      <path d="M18.52 3.64a4.58 4.58 0 0 0-5.84 5.84l-7.65 7.65a2.75 2.75 0 1 0 1.94 1.94l7.65-7.65a4.58 4.58 0 0 0 5.84-5.84.75.75 0 0 0-1.22-.27l-2.3 2.3-1.55-1.55 2.3-2.3a.75.75 0 0 0-.27-1.22ZM4.75 19.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    )
  }
};

const skillBadges: Record<string, { mark: string; color: string }> = {
  "React.js": { mark: "⚛", color: "text-cyan-300" },
  "Next.js": { mark: "N", color: "text-white" },
  JavaScript: { mark: "JS", color: "text-yellow-300" },
  TypeScript: { mark: "TS", color: "text-sky-300" },
  "Tailwind CSS": { mark: "TW", color: "text-cyan-300" },
  "Node.js": { mark: "N", color: "text-emerald-300" },
  "Express.js": { mark: "Ex", color: "text-slate-200" },
  "REST APIs": { mark: "API", color: "text-violet-300" },
  Authentication: { mark: "Auth", color: "text-rose-300" },
  "API Integration": { mark: "↔", color: "text-accent" },
  MongoDB: { mark: "M", color: "text-emerald-300" },
  Firebase: { mark: "Fb", color: "text-amber-300" },
  "Data Modeling": { mark: "DB", color: "text-teal-300" },
  "Cloud Storage": { mark: "☁", color: "text-sky-300" },
  GitHub: { mark: "GH", color: "text-white" },
  Postman: { mark: "Pm", color: "text-orange-300" },
  Vercel: { mark: "▲", color: "text-white" },
  "OpenAI API": { mark: "AI", color: "text-emerald-300" },
  "Gemini API": { mark: "G", color: "text-violet-300" }
};

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-5 py-20 md:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.12),transparent_28%)]" />
      <div className="absolute inset-0 -z-10 bg-[#05040f]/40" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center lg:hidden"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-accent">
            Skills
          </p>
          <h5 className="font-display text-4xl font-black text-white">Stack Of Technology</h5>
        </motion.div>

        <div className="relative grid gap-7 lg:grid-cols-[1fr_0.34fr_1fr] lg:grid-rows-[1fr_0.24fr_1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="pointer-events-none relative z-20 hidden aspect-square place-items-center rounded-full border border-accent/60 bg-ink/50 text-center shadow-[0_0_60px_rgba(167,139,250,0.20)] backdrop-blur lg:col-start-2 lg:row-start-2 lg:grid"
          >
            <div className="absolute inset-2 rounded-full border border-fuchsia/20" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Skills</p>
              <h2 className="mt-2 font-display text-2xl font-black leading-tight text-white">
                Stack Of
                <br />
                Technology
              </h2>
            </div>
          </motion.div>

          {skills.map((group, index) => {
            const meta = skillMeta[group.category as keyof typeof skillMeta];

            return (
              <motion.article
                key={group.category}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                className={`group relative min-h-[280px] overflow-visible rounded-[2.2rem] border border-accent/30 bg-panel/90 p-8 shadow-2xl shadow-black/20 backdrop-blur transition-colors hover:border-fuchsia/60 hover:shadow-[0_0_40px_rgba(167,139,250,0.12)] ${meta.position}`}
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-fuchsia px-6 py-2 text-sm font-bold text-white shadow-[0_12px_30px_rgba(167,139,250,0.30)]">
                  {meta.label}
                </div>
                <div className="absolute inset-0 -z-10 rounded-[2.2rem] bg-gradient-to-br from-accent/10 via-transparent to-fuchsia/10 opacity-0 transition group-hover:opacity-100" />

                <div className="mb-8 flex justify-center">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-glow">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current">
                      {meta.icon}
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
                  {group.items.map((skill) => {
                    const badge = skillBadges[skill] ?? { mark: skill.slice(0, 2), color: "text-accent" };

                    return (
                      <div key={skill} className="flex flex-col items-center text-center">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-slate-950/70 shadow-inner shadow-white/5 transition group-hover:border-accent/30">
                          <span className={`text-lg font-black ${badge.color}`}>{badge.mark}</span>
                        </div>
                        <p className="mt-3 text-sm font-medium leading-5 text-slate-200">{skill}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
