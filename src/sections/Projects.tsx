"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { type ProjectCategory, projects } from "@/data/portfolio";

const filters: Array<ProjectCategory | "All"> = ["All", "Full Stack", "AI", "Backend", "Frontend"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "All">("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="relative px-5 py-20 md:px-8">
      <div className="absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-violetGlow/10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <SectionHeader
            eyebrow="Projects"
            title="Featured Engineering Work"
            description="Project-focused work across full-stack systems, AI integrations, responsive interfaces, and backend workflows."
          />
        </motion.div>

        {/* Filter chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? "border-accent bg-accent text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-accent/50 hover:text-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Card grid */}
        <motion.div layout className="grid gap-7 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 20 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
