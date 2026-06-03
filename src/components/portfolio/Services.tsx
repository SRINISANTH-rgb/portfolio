import { motion } from "framer-motion";
import { Code, Brain, Layers, Cloud, Palette } from "lucide-react";
import { Section } from "./Section";

const services = [
  { icon: Code, title: "Web Development", desc: "Responsive, accessible, and fast modern web apps built with React." },
  { icon: Brain, title: "AI / ML Solutions", desc: "Models and intelligent features that learn from real-world data." },
  { icon: Layers, title: "Software Development", desc: "Clean, maintainable software with a focus on user experience." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Deploying and scaling apps using AWS, Docker, and modern DevOps." },
  { icon: Palette, title: "UI / UX Design", desc: "Crafting elegant interfaces with thoughtful design systems." },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={<>What I can <span className="gradient-text">help with</span>.</>}
      description="From idea to deployment — here's where I bring the most value."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative glass rounded-2xl p-6 hover:-translate-y-1 transition-transform"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/15 text-primary border border-primary/30 mb-5 group-hover:scale-110 transition">
              <s.icon size={22} />
            </div>
            <h3 className="font-semibold text-xl">{s.title}</h3>
            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}