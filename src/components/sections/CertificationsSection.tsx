import { motion } from "framer-motion";
import { Award, Certificate, Trophy } from "lucide-react";
import { CERTIFICATIONS, ACHIEVEMENTS } from "@/data/education";

export function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="text-center mb-20">
        <span className="section-label">Credentials</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-[1.1] tracking-tight mb-6">
          Certifications
        </h2>
        <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
          Professional certifications in Power BI, SQL, Python, digital marketing
          and data analytics.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            whileHover={{ y: -6 }}
          >
            <div className="p-8 rounded-[32px] bg-white border border-white/80 shadow-sm flex flex-col items-center text-center group hover:border-navy/20 transition-all duration-500">
              <div className="w-16 h-16 rounded-[24px] bg-navy/5 flex items-center justify-center text-navy mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-500">
                <Certificate className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-lg text-navy mb-2">{cert.name}</h3>
              <p className="text-slate-500 text-sm">{cert.issuer}</p>
              <div className="mt-auto pt-8 w-10 h-10 rounded-full bg-purple-600/5 flex items-center justify-center text-purple-600">
                <Award className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-charcoal/2 -z-10"></div>

      <div className="relative z-10 text-center mb-20">
        <span className="section-label">Recognition</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-[1.1] tracking-tight mb-6">
          Achievements
        </h2>
        <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
          Recognitions from academic and extracurricular competitions.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {ACHIEVEMENTS.map((ach, i) => (
          <motion.div
            key={ach.title}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            whileHover={{ y: -6 }}
          >
            <div className="p-10 rounded-[32px] bg-white border border-white/80 shadow-sm text-center group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-600/5 rounded-full blur-[60px] -translate-y-6 translate-x-6 group-hover:bg-purple-600/10 transition-colors"></div>
              <div className="relative z-10 inline-block mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy to-purple-600 flex items-center justify-center shadow-lg shadow-purple-600/25">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-purple-600 text-white text-[9px] font-bold rounded-full px-2 py-0.5">
                    Winner
                  </div>
                </div>
              </div>
              <h3 className="font-serif font-bold text-lg text-navy mb-2">{ach.title}</h3>
              <p className="text-purple-600 font-semibold text-sm mb-3">{ach.badge}</p>
              <p className="text-slate-500 text-xs">{ach.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
