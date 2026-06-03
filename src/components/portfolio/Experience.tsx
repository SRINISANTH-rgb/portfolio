import { motion } from "framer-motion";
import { Section } from "./Section";

const timeline = [
  { year: "2024 – Present", title: "B.E. CSE (AI & ML)", place: "Sri Eshwar College of Engineering", text: "Building a foundation in algorithms, systems, and intelligent software." },
  { year: "Ongoing", title: "Self-driven projects", place: "Independent", text: "Shipping web apps and AI experiments to apply what I learn." },
  { year: "Currently", title: "Skill deep-dives", place: "Software · AI/ML · Cloud · Web", text: "Hands-on learning across modern stacks and cloud platforms." },
  { year: "2028", title: "Graduation goal", place: "B.E. — AI & ML", text: "Aiming to step into industry with strong real-world skills." },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Journey"
      title={<>The road so <span className="gradient-text">far</span>.</>}
      description="Currently focused on academic projects, skill development, and hands-on learning in Software Development, AI/ML, Cloud Computing, and modern web technologies."
    >
      <div className="relative">
        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/40 to-transparent" />
        <div className="space-y-10">
          {timeline.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}
            >
              <div className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                <div className={`absolute left-0 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full gradient-primary glow flex items-center justify-center`}>
                  <div className="w-2 h-2 rounded-full bg-background" />
                </div>
                <div className="glass rounded-2xl p-6 inline-block w-full">
                  <div className="text-xs uppercase tracking-widest text-primary">{t.year}</div>
                  <h3 className="mt-2 text-lg font-semibold">{t.title}</h3>
                  <div className="text-sm text-foreground/60">{t.place}</div>
                  <p className="mt-3 text-sm text-foreground/70">{t.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}