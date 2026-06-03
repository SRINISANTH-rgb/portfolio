import { motion } from "framer-motion";
import { Code2, Globe, Brain, Database, Cloud } from "lucide-react";
import { Section } from "./Section";

const groups = [
  { icon: Code2, title: "Programming", items: ["Python", "Java", "C++", "JavaScript"] },
  { icon: Globe, title: "Web Development", items: ["HTML5", "CSS3", "React.js", "Node.js"] },
  { icon: Brain, title: "AI / ML", items: ["TensorFlow", "Scikit-learn"] },
  { icon: Database, title: "Databases", items: ["MySQL", "MongoDB"] },
  { icon: Cloud, title: "Cloud & DevOps", items: ["AWS", "Docker", "Git", "GitHub"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The tools I use to <span className="gradient-text">ship ideas</span>.</>}
      description="A growing toolkit spanning software engineering, AI/ML, and the modern web."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative glass rounded-2xl p-6 hover:border-primary/40 transition"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition pointer-events-none" />
            <div className="relative">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl gradient-primary text-primary-foreground mb-4">
                <g.icon size={20} />
              </div>
              <h3 className="font-semibold text-lg">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border/60 text-foreground/80 hover:border-primary/50 hover:text-foreground transition"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}