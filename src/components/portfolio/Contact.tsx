import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, Send } from "lucide-react";
import { Section } from "./Section";

const cards = [
  { icon: MapPin, label: "Location", value: "Coimbatore, Tamil Nadu, India", href: null },
  { icon: Mail, label: "Email", value: "srinirj2006@gmail.com", href: "mailto:srinirj2006@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 8248403050", href: "tel:+918248403050" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`Hi Srinisanth,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:srinirj2006@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(form.name)}&body=${body}`;
    setSent(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's <span className="gradient-text">build something</span>.</>}
      description="Have an idea, an opportunity, or just want to say hi? My inbox is open."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <div className="flex flex-col gap-4">
          {cards.map((c, i) => {
            const Inner = (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary border border-primary/30 flex items-center justify-center">
                  <c.icon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-foreground/60">{c.label}</div>
                  <div className="font-medium truncate">{c.value}</div>
                </div>
              </motion.div>
            );
            return c.href ? (
              <a key={c.label} href={c.href}>{Inner}</a>
            ) : (
              <div key={c.label}>{Inner}</div>
            );
          })}

          <div className="glass rounded-2xl p-5 flex items-center gap-3">
            <span className="text-sm text-foreground/60 mr-2">Find me on</span>
            <a href="https://github.com/SRINISANTH-rgb" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-xl border border-border/60 flex items-center justify-center hover:bg-white/5 hover:border-primary/40 transition">
              <Github size={16} />
            </a>
            <a href="https://www.linkedin.com/in/srinisanth-r-j-693746346/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl border border-border/60 flex items-center justify-center hover:bg-white/5 hover:border-primary/40 transition">
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-7 md:p-9 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs text-foreground/60">Your name</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-xl bg-white/5 border border-border/60 px-4 py-3 outline-none focus:border-primary/60 transition"
                placeholder="Jane Doe"
              />
            </label>
            <label className="block">
              <span className="text-xs text-foreground/60">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-xl bg-white/5 border border-border/60 px-4 py-3 outline-none focus:border-primary/60 transition"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs text-foreground/60">Message</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-xl bg-white/5 border border-border/60 px-4 py-3 outline-none focus:border-primary/60 transition resize-none"
              placeholder="Tell me a bit about your idea or opportunity…"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 gradient-primary text-primary-foreground rounded-full px-6 py-3 font-medium glow hover:scale-[1.02] transition"
          >
            <Send size={16} /> {sent ? "Opening mail…" : "Send message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}