import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { RestaurantIllustration } from "@/components/three/RestaurantIllustration";
import { Button } from "@/components/ui/Button";

export function FounderSection() {
  return (
    <section id="founder" className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-soft/60 -z-10"></div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        {/* Content side */}
        <div
          className="opacity-0 animate-[slideUp_1s_cubic-bezier(0.25,1,0.5,1)_forwards]"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="space-y-10">
            <span className="section-label">Founder</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-[1.1] tracking-tight mb-6">
              Building Beyond <span className="text-purple-600">My Career.</span>
            </h2>
            <p className="text-lg md:text-xl text-charcoal leading-relaxed max-w-lg mb-8">
              Alongside my professional career, I am building <span className="font-bold text-navy">Experivel</span>,
              a B2B restaurant technology startup. As Founder, I work on business development,
              customer requirements, market opportunities and product operations. Building a startup
              has strengthened my understanding of business challenges, customer behaviour, product
              thinking and data-driven decisions.
            </p>

            <div className="p-8 rounded-[32px] bg-white border border-white/80 shadow-sm space-y-5">
              <div className="flex items-start gap-3">
                <span className="w-0.5 h-4 rounded-full bg-navy mt-1 shrink-0" />
                <div className="text-left">
                  <p className="text-charcoal text-sm">
                    <span className="font-bold text-navy">Role:</span> Founder
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-0.5 h-4 rounded-full bg-navy mt-1 shrink-0" />
                <div className="text-left">
                  <p className="text-charcoal text-sm">
                    <span className="font-bold text-navy">Website:</span>{" "}
                    <a
                      href="https://experivel.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:underline"
                    >
                      experivel.in
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-0.5 h-4 rounded-full bg-navy mt-1 shrink-0" />
                <div className="text-left">
                  <p className="text-charcoal text-sm">
                    <span className="font-bold text-navy">Focus:</span> B2B Restaurant Technology
                  </p>
                </div>
              </div>
            </div>

            <Button
              as="a"
              href="https://experivel.in/"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-navy text-white hover:bg-purple-600 transition-all"
            >
              Explore Experivel <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Image side - 3D illustration */}
        <div className="relative h-[600px] lg:h-[700px] w-full order-2 lg:order-1">
          <Canvas
            shadows
            camera={{ position: [0, 1.1, 12.5], fov: 45 }}
            onCreated={({ camera }) => camera.lookAt(0, 0.9, 0)}
            className="absolute inset-0 h-full w-full"
          >
            <ambientLight intensity={0.7} />
            <pointLight position={[5, 5, 5]} intensity={0.8} color={0x0f172a} />
            <pointLight position={[-5, -5, 5]} intensity={0.5} color={0x7c3aed} />
            <RestaurantIllustration />
          </Canvas>

          {/* DOM overlay labels — kept outside the 3D tree */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-[4%] flex w-full -translate-x-1/2 flex-col items-center gap-2 text-center"
            >
              <span className="rounded-full border border-purple/15 bg-white/90 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-purple-600 shadow-sm backdrop-blur-sm">
                Experivel
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500 backdrop-blur-sm">
                Restaurant technology · Illustrative 3D
              </span>
            </motion.div>

            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="glass absolute left-[10%] top-[30%] rounded-full border border-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-purple shadow-sm"
            >
              Orders
            </motion.span>

            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="glass absolute right-[16%] top-[44%] rounded-full border border-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent shadow-sm"
            >
              POS
            </motion.span>

            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="glass absolute bottom-[22%] left-[44%] rounded-full border border-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate shadow-sm"
            >
              Kitchen
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
