import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Founder", href: "#founder" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#projects");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-20% 0% -65% 0%", threshold: 0 },
    );

    navLinks.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50">
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        <div className="px-6 lg:px-12 py-4 lg:py-5 border-b border-white/60 backdrop-blur-md bg-white/80">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="#"
              className="font-serif font-bold text-xl text-navy tracking-tight flex items-center gap-2"
            >
              <span className="w-8 h-8 rounded bg-accent flex items-center justify-center text-white text-xs font-bold shadow-md shadow-black/5">
                MM
              </span>
              <span>Mohit Mendhe</span>
            </a>

            <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "transition-colors hover:text-accent",
                    active === link.href ? "text-accent font-semibold" : "text-charcoal",
                  )}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/resume.pdf"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-[11px] font-bold uppercase tracking-wider hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20"
              >
                <FileText className="w-3 h-3" /> Resume
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2.5 rounded-xl hover:bg-charcoal/5 text-navy"
                onClick={() => setOpen(!open)}
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="lg:hidden border-b border-white/60 py-4 backdrop-blur-md bg-white/90">
              <div className="px-6 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block px-4 py-3.5 rounded-2xl text-base font-medium transition-colors",
                      active === link.href
                        ? "bg-accent/10 text-accent"
                        : "text-charcoal hover:bg-navy/5 hover:text-navy",
                    )}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="px-4 pt-2">
                  <a
                    href="/resume.pdf"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-accent text-white font-bold text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20"
                  >
                    <FileText className="w-4 h-4" /> Download Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
