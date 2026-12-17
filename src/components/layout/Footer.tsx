import { Mail, Phone, MapPin, ArrowUpRight, ArrowUp } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";

const LINKEDIN_URL = "https://www.linkedin.com/in/mohit-mendhe-aa7126202/";

export function Footer() {
  return (
    <footer className="px-6 pb-8 pt-4 lg:px-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-navy px-8 py-14 text-slate-300 lg:px-14 lg:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-purple/20 blur-[100px]" />

        <div className="relative z-10">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple text-xs font-black text-white shadow-lg shadow-accent/20">
                  MM
                </span>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  Mohit Mendhe
                </span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                Data Analyst | Business Intelligence | Business &amp; Sales Analytics.
                Turning business data into decisions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:bg-[#0A66C2]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:mendhemohit09@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://experivel.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Experivel"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:bg-purple"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Email
              </p>
              <a
                href="mailto:mendhemohit09@gmail.com"
                className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-accent" /> mendhemohit09@gmail.com
              </a>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Phone
              </p>
              <a
                href="tel:+918200145622"
                className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-accent" /> +91-8200145622
              </a>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Location
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4 text-accent" /> Rajkot, Gujarat, India
              </p>
            </div>
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Venture
              </p>
              <a
                href="https://experivel.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
              >
                experivel.in <ArrowUpRight className="h-3.5 w-3.5 text-purple" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Mohit Mendhe. Crafted for data analytics
              &amp; business intelligence.
            </p>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              Back to top <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
