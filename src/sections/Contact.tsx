"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";

const contactLinks = [
  {
    label: "Email",
    value: "saimasaleem7797@gmail.com",
    href: "mailto:saimasaleem7797@gmail.com",
    color: "from-sky-500/30 to-cyan-400/10",
    border: "border-sky-400/30",
    icon: (
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Zm2.5-.75a.75.75 0 0 0-.75.75v.3l7.25 4.53 7.25-4.53v-.3a.75.75 0 0 0-.75-.75h-13Zm13.75 3.1-6.85 4.28a.75.75 0 0 1-.8 0L4.75 9.85v6.65c0 .41.34.75.75.75h13c.41 0 .75-.34.75-.75V9.85Z" />
    ),
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/saima-saleem-/",
    color: "from-blue-600/30 to-blue-400/10",
    border: "border-blue-400/30",
    icon: (
      <path d="M6.94 8.86H3.96V20h2.98V8.86ZM5.45 4a1.73 1.73 0 1 0 0 3.46 1.73 1.73 0 0 0 0-3.46Zm7.03 4.86H9.62V20h2.98v-5.52c0-1.46.28-2.87 2.08-2.87 1.78 0 1.8 1.66 1.8 2.96V20h2.98v-6.12c0-3-1.6-5.3-4.2-5.3-1.25 0-2.1.69-2.45 1.34h-.04l-.29-1.06Z" />
    ),
  },
  {
    label: "GitHub",
    value: "SaimaSaleem12",
    href: "https://github.com/SaimaSaleem12",
    color: "from-slate-500/30 to-slate-400/10",
    border: "border-slate-400/30",
    icon: (
      <path
        fillRule="evenodd"
        d="M12 2.75a9.25 9.25 0 0 0-2.93 18.03c.46.08.63-.2.63-.44v-1.62c-2.55.56-3.09-1.1-3.09-1.1-.42-1.07-1.02-1.35-1.02-1.35-.84-.57.06-.56.06-.56.93.07 1.42.96 1.42.96.82 1.4 2.15 1 2.67.76.08-.6.32-1 .58-1.23-2.04-.23-4.18-1.02-4.18-4.54 0-1 .36-1.82.95-2.46-.1-.24-.41-1.18.09-2.45 0 0 .78-.25 2.55.94A8.85 8.85 0 0 1 12 5.4c.79 0 1.57.1 2.31.31 1.77-1.2 2.55-.94 2.55-.94.5 1.27.19 2.21.1 2.45.59.64.94 1.46.94 2.46 0 3.53-2.15 4.3-4.2 4.53.33.29.63.85.63 1.71v2.42c0 .24.17.52.64.44A9.25 9.25 0 0 0 12 2.75Z"
        clipRule="evenodd"
      />
    ),
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: "/Saima-Saleem-Resume.pdf",
    color: "from-violet-500/30 to-indigo-400/10",
    border: "border-violet-400/30",
    icon: (
      <path d="M7 3.5A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h10A2.5 2.5 0 0 0 19.5 18V8.3a.75.75 0 0 0-.22-.53l-4.55-4.55A.75.75 0 0 0 14.2 3H7Zm0 1.75h6.25V8c0 .97.78 1.75 1.75 1.75h2.75V18c0 .41-.34.75-.75.75H7a.75.75 0 0 1-.75-.75V6c0-.41.34-.75.75-.75Zm8 1.24 1.51 1.51H15a.25.25 0 0 1-.25-.25V6.49ZM8.5 12a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5A.75.75 0 0 1 8.5 12Zm0 3a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5A.75.75 0 0 1 8.5 15Z" />
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-20 md:px-8">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-80 bg-gradient-to-t from-accent/5 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <SectionHeader
            eyebrow="Contact"
            title="Interested In Working Together?"
            description="Let's connect about frontend roles, MERN stack work, internships, and full-stack web applications."
          />
        </motion.div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="mb-10 overflow-hidden rounded-[2rem] border border-accent/20 bg-gradient-to-r from-accent/10 via-white/[0.04] to-violetGlow/10 p-8 text-center shadow-xl shadow-black/10 backdrop-blur"
        >
          <p className="font-display text-2xl font-bold text-white md:text-3xl">
            Open to opportunities — let&apos;s build something great.
          </p>
          <p className="mt-3 text-slate-400">
            Available for internships, part-time roles, and freelance projects.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactLinks.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-[1.75rem] border ${item.border} bg-white/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur transition-colors hover:bg-white/[0.07]`}
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${item.color} opacity-60`} />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-slate-950/60 text-white shadow-inner">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-current transition group-hover:scale-110">
                  {item.icon}
                </svg>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                {item.label}
              </p>
              <p className="mt-2 font-semibold text-white">{item.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
