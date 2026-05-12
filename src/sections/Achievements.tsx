"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { honors, certifications } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export function Achievements() {
  return (
    <section id="achievements" className="relative px-5 py-20 md:px-8">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-72 -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/5 to-transparent blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp()}>
          <SectionHeader
            eyebrow="Achievements"
            title="Milestones & Proof Points"
            description="Academic honours, certifications, and continuous growth in software development."
          />
        </motion.div>

        {/* ── Honours ─────────────────────────────────────── */}
        <motion.h3
          {...fadeUp(0.05)}
          className="mb-5 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.25em] text-accent"
        >
          <span className="h-px flex-1 bg-accent/20" />
          Honors &amp; Awards
          <span className="h-px flex-1 bg-accent/20" />
        </motion.h3>

        <div className="mb-14 grid gap-5 sm:grid-cols-2">
          {honors.map((h, i) => (
            <motion.div
              key={`${h.title}-${h.period}`}
              {...fadeUp(0.1 + i * 0.1)}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-white/[0.04] p-7 shadow-xl shadow-black/10 backdrop-blur transition-colors hover:bg-white/[0.07]"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/20 via-violetGlow/10 to-transparent opacity-70" />
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />

              {/* medal icon */}
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-accent/30 bg-slate-950/60">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current text-accent" aria-hidden="true">
                  <path d="M12 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm-4 5.5a4 4 0 1 1 8 0 4 4 0 0 1-8 0Zm.6 7.13L8 22l4-2 4 2-.6-7.37A6.97 6.97 0 0 1 12 15a6.97 6.97 0 0 1-3.4-.87Z" />
                </svg>
              </div>

              <p className="font-display text-lg font-black text-white">{h.title}</p>
              <p className="mt-1 text-sm font-semibold text-accent">{h.issuer}</p>
              <span className="mt-3 inline-block rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                {h.period}
              </span>
              <p className="mt-3 text-sm leading-6 text-slate-400">{h.description}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Certifications ───────────────────────────────── */}
        <motion.h3
          {...fadeUp(0.2)}
          className="mb-5 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.25em] text-fuchsia"
        >
          <span className="h-px flex-1 bg-fuchsia/20" />
          Certifications
          <span className="h-px flex-1 bg-fuchsia/20" />
        </motion.h3>

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              {...fadeUp(0.25 + i * 0.1)}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-fuchsia/25 bg-white/[0.04] p-7 shadow-xl shadow-black/10 backdrop-blur transition-colors hover:bg-white/[0.07]"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fuchsia/15 via-pink-500/10 to-transparent opacity-70" />
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-fuchsia/10 blur-2xl transition group-hover:bg-fuchsia/20" />

              {/* certificate icon */}
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-fuchsia/30 bg-slate-950/60">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current text-fuchsia" aria-hidden="true">
                  <path d="M4 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4Zm0 1.5h16a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5ZM7 9a.75.75 0 0 0 0 1.5h10A.75.75 0 0 0 17 9H7Zm0 3.5a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5H7Z" />
                </svg>
              </div>

              <p className="font-display text-base font-black leading-snug text-white">{cert.title}</p>
              <p className="mt-1 text-sm font-semibold text-fuchsia">{cert.issuer}</p>
              <span className="mt-3 inline-block rounded-full border border-fuchsia/20 bg-fuchsia/10 px-3 py-1 text-xs font-bold text-fuchsia">
                {cert.date}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
