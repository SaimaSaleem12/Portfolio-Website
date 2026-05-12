"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/portfolio";

const stats = [
  { value: "4+", label: "Projects Built" },
  { value: "2+", label: "Internships" },
  { value: "MERN", label: "Core Stack" },
];

const fadeUp = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  }) as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40"
    >
      <div className="absolute inset-0 -z-10 bg-radial-grid" />
      <div className="absolute left-1/2 top-32 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -right-32 top-40 -z-10 h-72 w-72 rounded-full bg-fuchsia/10 blur-3xl" />
      <div className="absolute -left-24 bottom-20 -z-10 h-64 w-64 rounded-full bg-violetGlow/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        {/* Left */}
        <div>
          <motion.p
            {...fadeUp(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            MERN Stack Developer &amp; Software Engineering Student
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-display text-5xl font-black tracking-tight text-white md:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent to-violetGlow bg-clip-text text-transparent">
              Saima Saleem
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl"
          >
            I build scalable, responsive, and user-focused web applications using
            modern technologies and clean development practices.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-accent to-fuchsia px-7 py-3 font-bold text-white shadow-[0_0_28px_rgba(167,139,250,0.45)] transition hover:-translate-y-1 hover:shadow-[0_0_44px_rgba(167,139,250,0.6)]"
            >
              <span className="relative z-10">View Projects</span>
              <span className="absolute inset-0 -z-0 translate-y-full rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-7 py-3 font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-black text-white">{s.value}</p>
                <p className="mt-1 text-sm text-slate-400">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Tech pills */}
          <motion.div
            {...fadeUp(0.5)}
            className="mt-8 flex flex-wrap gap-2"
          >
            {techStack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-accent/40 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right — code card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-accent/30 via-fuchsia/15 to-violetGlow/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-1 shadow-2xl shadow-black/50 backdrop-blur">
            {/* Window bar */}
            <div className="flex items-center gap-2 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/90" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/90" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
              <span className="ml-auto text-xs text-slate-500">developer.ts</span>
            </div>

            <div className="rounded-[2rem] border border-white/8 bg-[#0a0f1e] p-6">
              <pre className="overflow-x-auto text-sm leading-7">
                <code>
                  <span className="text-violet-400">const</span>
                  <span className="text-white"> developer </span>
                  <span className="text-accent">=</span>
                  <span className="text-white"> {"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">name</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">&quot;Saima Saleem&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">focus</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">&quot;MERN Stack&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">builds</span>
                  <span className="text-white">: [</span>
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-300">&quot;scalable apps&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-300">&quot;AI systems&quot;</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-300">&quot;clean interfaces&quot;</span>
                  {"\n"}
                  {"  "}
                  <span className="text-white">],</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">mindset</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">&quot;problem solver&quot;</span>
                  {"\n"}
                  <span className="text-white">{"}"}</span>
                  <span className="text-slate-500">;</span>
                </code>
              </pre>
            </div>

            <div className="mt-2 grid grid-cols-3 gap-2 p-2">
              {[
                { name: "React", color: "text-cyan-300" },
                { name: "Node", color: "text-emerald-300" },
                { name: "MongoDB", color: "text-green-400" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-center transition hover:border-accent/30"
                >
                  <p className={`text-sm font-bold ${item.color}`}>{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
