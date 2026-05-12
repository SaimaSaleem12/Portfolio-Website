"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-20 md:px-8">
      <div className="absolute left-0 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/8 blur-3xl" />
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <SectionHeader
            eyebrow="Experience"
            title="Practical Development Experience"
            description="A clean timeline of frontend, full-stack, and team-based software engineering work."
          />
        </motion.div>

        <div className="relative space-y-6">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent md:left-8" />

          {experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
              className="relative pl-16 md:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-ink shadow-[0_0_12px_rgba(56,189,248,0.5)] md:left-6">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>

              <div className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.08)]">
                {/* Top inset accent */}
                <div className="absolute inset-x-0 top-0 h-px rounded-t-[1.75rem] bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                    <p className="mt-1 font-semibold text-slate-300">
                      {item.company}
                      <span className="mx-2 text-white/20">·</span>
                      <span className="text-sm font-medium text-slate-400">{item.type}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{item.location}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        fill="currentColor"
                      >
                        <path d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm3.47 4.47a.75.75 0 0 0-1.06 0L7 8.88 5.59 7.47a.75.75 0 1 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4a.75.75 0 0 0 0-1.06Z" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-accent/30 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
