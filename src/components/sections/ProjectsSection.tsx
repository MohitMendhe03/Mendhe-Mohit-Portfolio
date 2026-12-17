import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const PROJECT_IMAGES: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  2: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1600&auto=format&fit=crop",
  3: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
};

export function ProjectsSection() {
  return (
    <section id="projects" className="section relative overflow-hidden">
      <div className="relative z-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="section-label">Featured Work</span>
          <h2 className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy md:text-5xl lg:text-[3.6rem]">
            Data Analytics &amp;{" "}
            <span className="text-gradient">Business Intelligence</span>
          </h2>
          <p className="text-lg leading-relaxed text-slate-500">
            Case studies that combine business understanding with analytical thinking.
            Dashboard previews are illustrative mockups only.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="group grid overflow-hidden rounded-[32px] border border-navy/5 bg-white/85 shadow-sm backdrop-blur-sm transition-all duration-500 hover:border-accent/15 hover:shadow-2xl hover:shadow-accent/5 lg:grid-cols-[1.05fr_1fr]"
              >
                {/* Visual */}
                <div
                  className={cn(
                    "relative min-h-[260px] overflow-hidden bg-navy/5 sm:min-h-[340px] lg:min-h-[460px]",
                    isReversed && "lg:order-2",
                  )}
                >
                  <img
                    src={PROJECT_IMAGES[project.id] || PROJECT_IMAGES[1]}
                    alt={`${project.title} dashboard preview`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-navy/0 to-transparent" />

                  {project.illustrative && (
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-navy shadow-md backdrop-blur">
                      Illustrative Mockup
                    </span>
                  )}

                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-navy shadow-lg backdrop-blur">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[9px] font-black text-white">
                      {idx + 1}
                    </span>
                    Project {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    {project.tagline}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-navy md:text-[1.75rem]">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal">
                    {project.description}
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Objective
                      </div>
                      <p className="text-xs leading-relaxed text-charcoal sm:text-sm">
                        {project.objective}
                      </p>
                    </div>
                    <div>
                      <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Tools Used
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-navy/5 bg-navy/[0.03] px-2.5 py-1 text-[11px] font-semibold text-navy/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Key Focus
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.focus.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-accent/10 bg-accent-soft px-3 py-1 text-[11px] font-medium text-accent transition-colors group-hover:border-accent/25"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.impact && (
                    <p className="mt-6 border-t border-navy/5 pt-5 text-xs font-medium leading-relaxed text-purple">
                      {project.impact}
                    </p>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-accent"
                    >
                      Visit Experivel <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-center text-[11px] uppercase tracking-[0.18em] text-slate-400">
          <ExternalLink className="h-3.5 w-3.5" />
          Dashboard previews are illustrative mockups only — no fabricated results or
          metrics.
        </p>
      </div>
    </section>
  );
}
