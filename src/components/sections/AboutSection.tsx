import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Rocket, Sparkles } from "lucide-react";

const highlights = [
  {
    title: "Business Mindset",
    icon: Briefcase,
    text: "MBA graduate with hands-on experience across industrial sales, business development and operations.",
  },
  {
    title: "Analytical Thinking",
    icon: GraduationCap,
    text: "Developing expertise in Power BI, SQL, Python and business intelligence to turn challenges into insights.",
  },
  {
    title: "Entrepreneurial Execution",
    icon: Rocket,
    text: "Founder of Experivel, a B2B restaurant technology startup built on real customer problems.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="relative z-10 grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[360px] lg:max-w-none"
        >
          <div className="absolute -inset-3 -z-10 rounded-[40px] bg-gradient-to-br from-accent/20 via-purple/10 to-transparent blur-2xl" />
          <div className="glass overflow-hidden rounded-[34px] p-2.5 shadow-xl shadow-navy/10">
            <img
              src="/profile.jpg"
              alt="Mohit Mendhe"
              className="aspect-[4/5] w-full rounded-[26px] object-cover object-top"
            />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -bottom-5 -right-3 flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-lg sm:-right-6"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Focus
              </div>
              <div className="text-xs font-bold text-navy">Data → Decisions</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Content side */}
        <div className="space-y-9">
          <div>
            <span className="section-label">About Me</span>
            <h2 className="mb-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy md:text-5xl lg:text-[3.4rem]">
              Beyond Numbers, <br className="hidden sm:block" />
              I Understand <span className="text-gradient">Business.</span>
            </h2>
            <div className="max-w-xl space-y-4 text-base leading-relaxed text-charcoal md:text-lg">
              <p>
                I am an MBA graduate with an engineering background and experience
                across industrial sales, business development, customer relationship
                management and business operations.
              </p>
              <p>
                My professional journey has helped me understand how businesses
                operate, how decisions impact revenue, and why data plays an
                important role in business growth.
              </p>
              <p>
                I am developing my expertise in Data Analytics, Power BI, SQL, Python
                and business intelligence to turn business challenges into measurable
                insights — and I am building{" "}
                <span className="font-semibold text-navy">Experivel</span>, a
                restaurant technology startup, where I work on business development,
                customer requirements and product operations.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-navy/5 bg-white/70 p-6 backdrop-blur-sm">
            <p className="font-serif text-lg font-bold tracking-tight text-navy md:text-xl">
              Business Mindset. Analytical Thinking. Entrepreneurial Execution.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                >
                  <div className="group h-full rounded-2xl border border-navy/5 bg-white/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mb-1.5 text-sm font-bold text-navy">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-500">{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
