import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";

const roles = ["Software Developer", "AI/ML Enthusiast", "Web Developer", "Cloud Learner"];

function useTyping() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      setText(next);
      if (!deleting && next === current) setTimeout(() => setDeleting(true), 1400);
      else if (deleting && next === "") {
        setDeleting(false);
        setI((i + 1) % roles.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return text;
}

export function Hero() {
  const typed = useTyping();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute top-20 -left-20 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl animate-blob pointer-events-none" style={{ animationDelay: "3s" }} />

      <div className="relative mx-auto max-w-6xl px-6 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center w-full">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs text-foreground/80 mb-6">
            <Sparkles size={12} className="text-primary" />
            Available for opportunities · Class of 2028
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Hi, I'm <span className="gradient-text">Srinisanth RJ</span>.
          </h1>
          <div className="mt-5 text-2xl md:text-3xl text-foreground/80 h-10">
            <span className="text-foreground/60">I'm a </span>
            <span className="text-foreground font-medium">{typed}</span>
            <span className="inline-block w-0.5 h-7 bg-primary ml-1 align-middle animate-pulse" />
          </div>
          <p className="mt-6 max-w-xl text-foreground/70 leading-relaxed">
            A passionate Engineering Student specializing in Artificial Intelligence and Machine Learning.
            I build intelligent systems and modern web applications that solve real-world problems.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 gradient-primary text-primary-foreground rounded-full px-6 py-3 font-medium glow hover:scale-[1.02] transition">
              View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 font-medium hover:bg-white/10 transition">
              <Mail size={16} /> Contact Me
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium border border-border/60 hover:bg-white/5 transition">
              <Download size={16} /> Resume
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}