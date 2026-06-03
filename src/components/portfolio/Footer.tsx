export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10 mt-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
        <div>
          © {new Date().getFullYear()} <span className="gradient-text font-medium">Srinisanth RJ</span>. Built with React, Tailwind & Framer Motion.
        </div>
        <div>Designed and developed with care.</div>
      </div>
    </footer>
  );
}