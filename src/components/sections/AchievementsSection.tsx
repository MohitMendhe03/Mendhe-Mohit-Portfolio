import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/education";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section">
      <div className="section-header">
        <h2 className="text-3xl md:text-4xl font-bold text-navy tracking-tight">
          Achievements
        </h2>
        <p className="text-slate text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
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
            whileHover={{ y: -8 }}
          >
            <div className="glass-card p-8 text-center group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-[60px] -translate-y-6 translate-x-6 group-hover:bg-accent/10 transition-colors"></div>
              <div className="relative z-10 inline-block mb-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center shadow-lg shadow-purple/25">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-3 -right-3 bg-accent text-white text-[10px] font-bold rounded-full px-2 py-0.5">
                    Winner
                  </div>
                </div>
              </div>
              <h3 className="font-bold text-navy text-lg mb-1">{ach.title}</h3>
              <p className="text-accent font-semibold text-sm mb-3">{ach.badge}</p>
              <p className="text-slate text-xs">{ach.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
