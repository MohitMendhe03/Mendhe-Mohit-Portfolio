import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, FileText, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/BrandIcons";

const LINKEDIN_URL = "https://www.linkedin.com/in/mohit-mendhe-aa7126202/";
const EMAIL = "mendhemohit09@gmail.com";

export function ContactSection() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Mohit,\n\n${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setIsSent(true);
    form.reset();
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[10%] top-[10%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute bottom-[5%] right-[5%] h-[420px] w-[420px] rounded-full bg-purple/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="section-label">Get in Touch</span>
          <h2 className="mb-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy md:text-5xl lg:text-[3.6rem]">
            Let&apos;s Connect and Create Something{" "}
            <span className="text-gradient">Meaningful.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-500">
            Open to Data Analytics, Business Intelligence and Business Analytics
            opportunities. Whether it&apos;s a role, a project or a conversation about
            data — I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-navy/5 bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0A66C2]/30 hover:shadow-xl hover:shadow-[#0A66C2]/5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0A66C2]/10 text-[#0A66C2]">
                <LinkedInIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-navy">LinkedIn</span>
                <span className="block truncate text-xs text-slate-500">
                  linkedin.com/in/mohit-mendhe-aa7126202
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0A66C2]" />
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-4 rounded-3xl border border-navy/5 bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-navy">Email</span>
                <span className="block truncate text-xs text-slate-500">{EMAIL}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
            </a>

            <div className="grid gap-5 sm:grid-cols-2">
              <a
                href="tel:+918200145622"
                className="group flex items-center gap-3 rounded-3xl border border-navy/5 bg-white/80 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple/30 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple/10 text-purple">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Phone
                  </span>
                  <span className="block text-sm font-semibold text-navy">
                    +91-8200145622
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-3 rounded-3xl border border-navy/5 bg-white/80 p-5 backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Location
                  </span>
                  <span className="block text-sm font-semibold text-navy">
                    Rajkot, Gujarat
                  </span>
                </span>
              </div>
            </div>

            <a
              href="/resume.pdf"
              className="group flex items-center justify-between gap-4 rounded-3xl border border-accent/20 bg-gradient-to-r from-accent to-purple p-6 text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/30"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <FileText className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">Download Resume</span>
                  <span className="block text-xs text-white/75">
                    Full experience, skills &amp; education
                  </span>
                </span>
              </span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="rounded-[32px] border border-navy/5 bg-white/85 p-8 shadow-sm backdrop-blur-sm lg:p-10">
              <h3 className="mb-1 font-serif text-2xl font-bold text-navy">
                Send a Message
              </h3>
              <p className="mb-7 text-sm text-slate-500">
                Fill this in and it will open your email app, pre-filled.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-navy/10 bg-white px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-xl border border-navy/10 bg-white px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="Tell me about the role or project..."
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="flex w-full items-center justify-center gap-2 py-4"
                >
                  Send Message <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
              {isSent && (
                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-sm font-medium text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" /> Your email app should now be
                  open with the message ready to send.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
