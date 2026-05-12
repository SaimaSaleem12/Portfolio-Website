"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";

const aboutCards = [
  {
    title: "Software Engineering Student",
    metric: "FAST NUCES",
    description:
      "Practical development experience across web applications, technical learning environments, and collaborative academic projects.",
    icon: (
      <path d="M12 3 2.75 8 12 13l7.25-3.92V15h1.5V8L12 3Zm0 11.7L5.5 11.2v3.55c0 1.72 2.91 3.5 6.5 3.5s6.5-1.78 6.5-3.5V11.2L12 14.7Z" />
    )
  },
  {
    title: "MERN Stack Developer",
    metric: "Full Stack",
    description:
      "Focused on clean UI, scalable backend systems, responsive interfaces, REST APIs, and performance-driven implementation.",
    icon: (
      <path d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v12.5A2.75 2.75 0 0 1 17.25 21H6.75A2.75 2.75 0 0 1 4 18.25V5.75Zm2.75-1A1.25 1.25 0 0 0 5.5 6v2h13V6a1.25 1.25 0 0 0-1.25-1.25H6.75ZM5.5 9.5v8.75c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25V9.5h-13Zm3.16 2.47a.75.75 0 0 1 1.06 0l1.47 1.47a.75.75 0 0 1 0 1.06l-1.47 1.47a.75.75 0 1 1-1.06-1.06l.94-.94-.94-.94a.75.75 0 0 1 0-1.06Zm4.09 3.78a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H13.5a.75.75 0 0 1-.75-.75Z" />
    )
  },
  {
    title: "AI Product Builder",
    metric: "Modern Apps",
    description:
      "Exploring AI-powered applications, automation, and modern product development to build useful digital solutions.",
    icon: (
      <path d="M12 2.75a.75.75 0 0 1 .75.75v1.1a7.44 7.44 0 0 1 3.24 1.34l.78-.78a.75.75 0 1 1 1.06 1.06l-.78.78a7.44 7.44 0 0 1 1.34 3.24h1.1a.75.75 0 0 1 0 1.5h-1.1a7.44 7.44 0 0 1-1.34 3.24l.78.78a.75.75 0 1 1-1.06 1.06l-.78-.78a7.44 7.44 0 0 1-3.24 1.34v1.1a.75.75 0 0 1-1.5 0v-1.1a7.44 7.44 0 0 1-3.24-1.34l-.78.78a.75.75 0 0 1-1.06-1.06l.78-.78a7.44 7.44 0 0 1-1.34-3.24h-1.1a.75.75 0 0 1 0-1.5h1.1a7.44 7.44 0 0 1 1.34-3.24l-.78-.78A.75.75 0 1 1 7.23 5.16l.78.78a7.44 7.44 0 0 1 3.24-1.34V3.5a.75.75 0 0 1 .75-.75Zm0 3.25a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-2.4 5.25a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm4.8 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm-4.06 2.08a.75.75 0 0 1 1.03.25c.12.2.33.42.63.42s.51-.22.63-.42a.75.75 0 1 1 1.28.78c-.31.51-.94 1.14-1.91 1.14s-1.6-.63-1.91-1.14a.75.75 0 0 1 .25-1.03Z" />
    )
  }
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-20 md:px-8">
      <div className="absolute left-10 top-24 -z-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 -z-10 h-64 w-64 rounded-full bg-violetGlow/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeader
            eyebrow="About"
            title="Software Engineer & MERN Stack Developer"
            description="I build responsive, scalable, and user-focused web applications with modern technologies. Passionate about full-stack development, AI-powered systems, and creating impactful digital experiences."
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {aboutCards.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/10 backdrop-blur transition-colors hover:border-accent/50"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-glow">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current">
                      {item.icon}
                    </svg>
                  </div>
                  <span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {item.metric}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="mt-8 rounded-[2rem] border border-accent/20 bg-gradient-to-r from-accent/10 via-white/[0.04] to-violetGlow/10 p-5 text-center backdrop-blur"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Full-stack thinking · Clean interfaces · Scalable systems · AI-powered workflows
          </p>
        </motion.div>
      </div>
    </section>
  );
}
