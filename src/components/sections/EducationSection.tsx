import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import { EDUCATION } from "@/data/education";

const SCHOOL_IMAGES: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1600&auto=format&fit=crop",
  2: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?q=80&w=1600&auto=format&fit=crop",
};

export function EducationSection() {
  return (
    <section id="education" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-navy/2 -z-10"></div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-10">
          <span className="section-label">Education</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-[1.1] tracking-tight mb-6">
            Academic <span className="text-purple-600">Foundation</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-lg mb-8">
            An engineering foundation combined with a business degree — the
            technical and analytical base for data-driven decisions.
          </p>
        </div>

        {EDUCATION.map((edu) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: edu.id * 0.1, duration: 0.8 }}
          >
            <div className="relative p-10 rounded-[32px] bg-white border border-white/80 shadow-sm group overflow-hidden">
              <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                <img
                  src={SCHOOL_IMAGES[edu.id]}
                  alt={edu.institution}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-navy/5 flex items-center justify-center text-navy shrink-0 group-hover:rotate-12 transition-transform duration-500">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-navy">{edu.degree}</h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-500 mb-8">
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-navy w-20 inline-block">Location:</span>
                    {edu.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-navy w-20 inline-block">Duration:</span>
                    {edu.duration}
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-navy uppercase tracking-wider mb-3 block">Relevant Subjects</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.subjects.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded bg-navy/5 text-navy text-[10px] font-medium border border-navy/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
