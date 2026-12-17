import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { ArrowRight, Download } from "lucide-react";
import { HeroDashboard } from "@/components/three/HeroDashboard";
import { Button } from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/BrandIcons";

export type MousePosition = { x: number; y: number };

const LINKEDIN_URL = "https://www.linkedin.com/in/mohit-mendhe-aa7126202/";

export function HeroSection() {
  const mouseRef = useRef<MousePosition>({ x: 0, y: 0 });
  const [mouse, setMouse] = useState<MousePosition>({ x: 0, y: 0 });
  const ticking = useRef(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
    };
    if (!ticking.current) {
      ticking.current = true;
      requestAnimationFrame(() => {
        setMouse(mouseRef.current);
        ticking.current = false;
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden px-6 pb-24 pt-28 lg:px-12"
      onMouseMove={handleMouseMove}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <div className="absolute left-[-12%] top-[-12%] h-[720px] w-[720px] rounded-full bg-accent/10 blur-[140px] animate-blob" />
        <div
          className="absolute right-[-16%] top-[22%] h-[640px] w-[640px] rounded-full bg-purple/10 blur-[140px] animate-blob"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Left: Editorial content */}
        <div className="space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-accent-soft/80 px-4 py-2 text-[13px] font-semibold text-accent backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to Data Analytics &amp; Business Intelligence roles
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: "easeOut" }}
          >
            <h1 className="font-serif text-[2.75rem] font-bold leading-[1.02] tracking-tight text-navy sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              Hello, I&apos;m <span className="text-gradient">Mohit Mendhe.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: "easeOut" }}
            className="text-lg font-semibold tracking-wide text-navy md:text-xl"
          >
            Data Analyst <span className="text-accent">|</span> Business Intelligence{" "}
            <span className="text-accent">|</span> Business &amp; Sales Analytics
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
            className="space-y-5"
          >
            <p className="max-w-xl text-lg leading-relaxed text-charcoal md:text-xl">
              &ldquo;I transform raw data into meaningful insights that help businesses
              make smarter decisions.&rdquo;
            </p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
              <span>MBA Graduate</span>
              <span className="text-accent">·</span>
              <span>Engineering Background</span>
              <span className="text-accent">·</span>
              <span>Power BI</span>
              <span className="text-accent">·</span>
              <span>SQL</span>
              <span className="text-accent">·</span>
              <span>Python</span>
              <span className="text-accent">·</span>
              <span>Advanced Excel</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button as="a" href="#projects" size="lg" className="gap-2 px-7 py-4">
              Explore My Projects <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              as="a"
              href="/resume.pdf"
              variant="outline"
              size="lg"
              className="gap-2 px-7 py-4"
            >
              <Download className="h-5 w-5" /> Download Resume
            </Button>
            <Button
              as="a"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="gap-2 border border-navy/10 bg-white/70 px-6 py-4 text-navy backdrop-blur-sm hover:bg-white"
            >
              <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" /> Connect on LinkedIn
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-500"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Sales Engineer @ Rittal India
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-purple" />
              Founder @ Experivel
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-navy/40" />
              Rajkot, Gujarat, India
            </span>
          </motion.div>
        </div>

        {/* Right: Profile photo + 3D dashboard */}
        <div className="relative flex w-full flex-col items-center xl:block xl:h-[660px]">
          {/* soft gradient glow */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-accent/25 via-purple/15 to-transparent blur-3xl sm:h-[440px] sm:w-[440px]" />

          {/* Profile photo card — fully visible, face never covered */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative z-10 w-[250px] sm:w-[300px] xl:absolute xl:-left-2 xl:top-4 xl:w-[300px]"
          >
            <div className="glass overflow-hidden rounded-[34px] p-2.5 shadow-2xl shadow-accent/15">
              <img
                src="/profile.jpg"
                alt="Mohit Mendhe – Data Analyst and Business Intelligence professional"
                width={1680}
                height={2000}
                className="aspect-[4/5] w-full rounded-[26px] object-cover object-top"
              />
            </div>

            {/* Floating glass badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -left-6 top-8 hidden rounded-2xl px-4 py-3 shadow-lg sm:block"
            >
              <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Role
              </div>
              <div className="text-sm font-bold text-navy">Data Analyst</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="glass absolute -left-6 bottom-8 hidden rounded-2xl px-4 py-3 shadow-lg sm:block"
            >
              <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Founder
              </div>
              <div className="text-sm font-bold text-navy">Experivel</div>
            </motion.div>
          </motion.div>

          {/* Floating interactive 3D analytics dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pointer-events-none relative z-20 -mt-14 h-[270px] w-[270px] self-end sm:-mt-16 sm:h-[320px] sm:w-[320px] xl:absolute xl:bottom-0 xl:right-0 xl:mt-0 xl:h-[350px] xl:w-[340px]"
          >
            <div className="relative h-full w-full">
              <Canvas
                shadows
                dpr={[1, 1.75]}
                camera={{ position: [0, 0.4, 6.5], fov: 50 }}
                className="absolute inset-0 h-full w-full"
              >
                <ambientLight intensity={0.6} />
                <pointLight position={[3, 3, 3]} intensity={0.7} color={0x2563eb} />
                <pointLight position={[-4, -2, 4]} intensity={0.35} color={0x7c3aed} />
                <HeroDashboard mouse={mouse} />
              </Canvas>

              {/* Illustrative DOM overlay — kept outside the 3D tree */}
              <span className="absolute right-0 top-0 z-10 inline-flex items-center rounded-full border border-navy/10 bg-white/85 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-slate-500 shadow-sm backdrop-blur-sm">
                Illustrative mockup
              </span>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute left-1/2 top-[10%] z-10 w-[136px] -translate-x-1/2 rounded-2xl px-3 py-2.5 shadow-xl sm:w-[160px] sm:px-4 sm:py-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    Sample KPI
                  </span>
                  <span className="text-[8px] font-bold text-emerald-500">▲ 18%</span>
                </div>
                <div className="mt-0.5 font-serif text-base font-bold text-navy sm:text-xl">
                  $1.24M
                </div>
                <div className="mt-1.5 flex items-end gap-1">
                  {[7, 11, 8, 13, 10, 15, 12].map((h, i) => (
                    <span
                      key={i}
                      className="w-1.5 rounded-sm bg-gradient-to-t from-accent to-purple"
                      style={{ height: `${h * 1.2}px` }}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="glass absolute left-0 top-[48%] z-10 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold text-accent shadow-md sm:text-[10px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> SQL
              </motion.span>

              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="glass absolute right-0 top-[31%] z-10 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold text-purple shadow-md sm:text-[10px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple" /> Power BI
              </motion.span>

              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
                className="glass absolute bottom-[16%] right-[4%] z-10 rounded-full px-2.5 py-1 text-[9px] font-bold text-navy shadow-md sm:text-[10px]"
              >
                Python
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
          Scroll
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-navy/15 p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </span>
      </motion.div>
    </section>
  );
}
