import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { AchievementsSection } from "@/components/sections/CertificationsSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { Marquee } from "@/components/ui/Marquee";

const MARQUEE_ITEMS = [
  "Power BI",
  "SQL",
  "Python",
  "DAX",
  "Advanced Excel",
  "Business Intelligence",
  "Data Visualization",
  "KPI Analysis",
  "Sales Analytics",
  "MIS Reporting",
  "CRM Systems",
  "Market Research",
];

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-navy selection:bg-accent selection:text-white">
      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-screen"
      >
        <HeroSection />

        <Marquee items={MARQUEE_ITEMS} />

        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <SkillsSection />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <ProjectsSection />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ExperienceSection />
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <EducationSection />
        </ScrollReveal>

        <ScrollReveal delay={0.14}>
          <CertificationsSection />
        </ScrollReveal>

        <ScrollReveal delay={0.16}>
          <AchievementsSection />
        </ScrollReveal>

        <ScrollReveal delay={0.18}>
          <FounderSection />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <ContactSection />
        </ScrollReveal>

        <Footer />
      </motion.div>
    </div>
  );
}
