import { motion } from "framer-motion";
import { Clock, MapPin, PieChart, CheckCircle2 } from "lucide-react";
import { EXPERIENCE, type Experience } from "@/data/experience";
import { cn } from "@/lib/utils";

function initials(company: string) {
  return company
    .replace(/Pvt\.?|Ltd\.?|India|Technologies|EdTech/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function TimelineItem({ job, index }: { job: Experience; index: number }) {
  const isLeft = index % 2 === 0;
  const isCurrent = /present/i.test(job.duration);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
      className={cn(
        "relative mb-10 md:mb-14 md:w-1/2",
        isLeft ? "md:pr-12" : "md:ml-auto md:pl-12",
      )}
    >
      {/* Timeline dot */}
      <span
        className={cn(
          "absolute top-8 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white shadow-md",
          isCurrent ? "bg-accent" : "bg-navy/30",
          "left-5 md:left-auto",
          isLeft ? "md:right-0 md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2",
        )}
      >
        {isCurrent && (
          <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-accent/50" />
        )}
      </span>

      <div className="ml-12 rounded-[28px] border border-navy/5 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/15 hover:shadow-xl hover:shadow-accent/5 md:ml-0 md:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/12 to-purple/12 font-serif text-base font-bold text-navy">
              {initials(job.company)}
            </span>
            <div>
              <h3 className="font-serif text-lg font-bold leading-tight text-navy">
                {job.position}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-accent">{job.company}</p>
            </div>
          </div>
          {isCurrent && (
            <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-accent sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Current
            </span>
          )}
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-navy/50" /> {job.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-navy/50" /> {job.location}
          </span>
        </div>

        <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600">
          {job.responsibilities.map((r, j) => (
            <li key={j} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
              <span>{r}</span>
            </li>
          ))}
        </ul>

        {job.highlight && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-purple/15 bg-purple/5 px-4 py-3">
            <PieChart className="mt-0.5 h-4 w-4 shrink-0 text-purple" />
            <p className="text-xs font-medium leading-relaxed text-purple">
              {job.highlight}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section relative overflow-hidden">
      <div className="relative z-10">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="section-label">Professional Journey</span>
          <h2 className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy md:text-5xl lg:text-[3.6rem]">
            Experience &amp; <span className="text-gradient">Analytical Impact</span>
          </h2>
          <p className="text-lg leading-relaxed text-slate-500">
            A timeline across B2B sales, business development and analytics — where
            business context meets data-driven thinking.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-accent/40 via-navy/10 to-transparent md:left-1/2 md:-translate-x-1/2" />
          {EXPERIENCE.map((job, i) => (
            <TimelineItem key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
