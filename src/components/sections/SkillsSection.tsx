import { motion } from "framer-motion";
import { Activity, Layers, Briefcase, ArrowRight } from "lucide-react";
import { SKILLS } from "@/data/skills";
import { Button } from "@/components/ui/Button";

type Meta = {
  icon: typeof Activity;
  iconWrap: string;
  pill: string;
  label: string;
};

const META: Record<string, Meta> = {
  "Data Analytics": {
    icon: Activity,
    iconWrap: "bg-accent/10 text-accent",
    pill: "hover:border-accent/30 hover:bg-accent-soft hover:text-accent",
    label: "Insight",
  },
  "Technical Skills": {
    icon: Layers,
    iconWrap: "bg-purple/10 text-purple",
    pill: "hover:border-purple/30 hover:bg-purple-soft hover:text-purple",
    label: "Toolkit",
  },
  "Business Skills": {
    icon: Briefcase,
    iconWrap: "bg-navy/10 text-navy",
    pill: "hover:border-navy/25 hover:bg-navy/5 hover:text-navy",
    label: "Strategy",
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="section relative overflow-hidden">
      <div className="relative z-10">
        <div className="mx-auto mb-16 flex max-w-5xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-label">Capabilities</span>
            <h2 className="mb-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy md:text-5xl lg:text-[3.6rem]">
              Technical &amp;{" "}
              <span className="text-gradient">Business Skills</span>
            </h2>
            <p className="text-lg leading-relaxed text-slate-500">
              A blend of data analytics, technical tools and business acumen — built to
              turn business questions into measurable answers.
            </p>
          </div>
          <Button variant="outline" as="a" href="#projects" size="lg" className="shrink-0 gap-2 px-7 py-4">
            See how I apply these <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SKILLS.map((category, catIdx) => {
            const meta = META[category.title] ?? META["Data Analytics"];
            const Icon = meta.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: catIdx * 0.1, duration: 0.7, ease: "easeOut" }}
                className="group relative flex h-full flex-col rounded-[32px] border border-navy/5 bg-white/85 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy/10 hover:shadow-xl hover:shadow-accent/5"
              >
                <div className="mb-6 flex items-center gap-3.5">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${meta.iconWrap} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold leading-tight text-navy">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {meta.label} · {category.items.length} capabilities
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.04, duration: 0.4 }}
                      className={`inline-flex cursor-default items-center gap-1.5 rounded-full border border-navy/5 bg-white px-3 py-1.5 text-xs font-medium text-charcoal transition-all duration-200 ${meta.pill}`}
                    >
                      <span className="h-1 w-1 rounded-full bg-current opacity-50" />
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-navy/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.3, ease: "easeOut", delay: 0.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-accent to-purple"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
