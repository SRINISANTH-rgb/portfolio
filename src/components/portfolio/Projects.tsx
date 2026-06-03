import { motion } from "framer-motion";
import { Github, ExternalLink, Calendar, Hospital } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    title: "Eventsphere",
    tag: "Web Platform",
    icon: Calendar,
    desc: "A smart event discovery and management platform for college students. Discover, explore, and register for technical, cultural, sports, and academic events with personalized recommendations and real-time updates.",
    tech: ["React.js", "JavaScript", "Firebase Auth", "Firestore", "Firebase Storage"],
    features: ["Event discovery", "Personalized recommendations", "Real-time notifications", "Responsive UI"],
    github: "https://github.com/SRINISANTH-rgb",
    demo: "#",
    gradient: "from-violet-500/30 to-blue-500/30",
  },
  {
    title: "Hospital Management System",
    tag: "Desktop App",
    icon: Hospital,
    desc: "A software solution that automates and manages hospital operations including patient records, appointments, billing, prescriptions, and administrative workflows.",
    tech: ["Python", "CustomTkinter", "Tkinter", "Datetime", "OS"],
    features: ["Patient management", "Appointment scheduling", "Billing system", "Prescriptions"],
    github: "https://github.com/SRINISANTH-rgb",
    demo: null,
    gradient: "from-fuchsia-500/30 to-indigo-500/30",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Selected <span className="gradient-text">work</span>.</>}
      description="A few things I've built while learning, exploring, and shipping."
    >
      <div className="grid lg:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group glass rounded-3xl overflow-hidden flex flex-col hover:border-primary/40 transition"
          >
            <div className={`relative h-48 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
              <p.icon size={64} className="text-white/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.2} />
              <span className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs">{p.tag}</span>
            </div>
            <div className="p-7 flex flex-col flex-1">
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-foreground/70 text-sm leading-relaxed">{p.desc}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-foreground/70">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-border/60 flex gap-3">
                <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm rounded-full px-4 py-2 border border-border/60 hover:bg-white/5 transition">
                  <Github size={15} /> Code
                </a>
                {p.demo && (
                  <a href={p.demo} className="inline-flex items-center gap-2 text-sm rounded-full px-4 py-2 gradient-primary text-primary-foreground hover:opacity-90 transition">
                    <ExternalLink size={15} /> Live demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}