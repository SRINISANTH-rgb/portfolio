import { motion } from "framer-motion";
import { GraduationCap, Lightbulb, Rocket, Target } from "lucide-react";
import { Section } from "./Section";

const traits = [
  { icon: Lightbulb, label: "Curious by nature", text: "Always exploring the next idea in AI." },
  { icon: Rocket, label: "Builder mindset", text: "Shipping projects, not just learning theory." },
  { icon: Target, label: "Outcome focused", text: "Solving real problems with intelligent systems." },
];

export function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>A student engineer with a <span className="gradient-text">builder's mindset</span>.</>}>
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-10"
        >
          <p className="text-foreground/80 leading-relaxed text-lg">
            I enjoy building innovative software solutions, intelligent systems, and modern web applications
            that solve real-world problems. My goal is to continuously learn, create impactful technology,
            and contribute to the future of AI-driven development.
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {traits.map((t) => (
              <div key={t.label} className="rounded-2xl border border-border/60 p-4">
                <t.icon className="text-primary mb-3" size={20} />
                <div className="font-medium">{t.label}</div>
                <div className="text-sm text-foreground/60 mt-1">{t.text}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative glass rounded-3xl p-8 overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-3 text-primary">
              <GraduationCap size={22} />
              <span className="text-sm uppercase tracking-widest">Education</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold">Bachelor of Engineering</h3>
            <p className="mt-1 text-foreground/70">Computer Science & Engineering (AI & ML)</p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-border/60 pb-3">
                <span className="text-foreground/60">Institution</span>
                <span className="font-medium">Sri Eshwar College of Engineering</span>
              </div>
              <div className="flex justify-between border-b border-border/60 pb-3">
                <span className="text-foreground/60">Specialization</span>
                <span className="font-medium">AI & ML</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Graduation</span>
                <span className="font-medium gradient-text">2028</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}