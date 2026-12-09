import { useEffect, useRef, useState } from "react";
import FloatingDock from "@/components/FloatingDock";
import HeroTerminal from "@/components/HeroTerminal";
import ProjectsSection from "@/components/ProjectsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactFooter from "@/components/ContactFooter";
import { mountTypingBackdrop } from "@/components/portfolio-motion/typing-backdrop.js";
import "@/components/portfolio-motion/styles.css";

const Index = () => {
  const host = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = host.current?.querySelector<HTMLElement>("#home");
    if (!host.current || !hero || !viewport.current || !canvas.current) return;
    return mountTypingBackdrop(host.current, hero, viewport.current, canvas.current);
  }, []);

  return (
    <div ref={host} className={`motion-host min-h-screen bg-background text-foreground ${paused ? "motion-paused" : ""}`}>
      <div className="motion-stack" aria-hidden="true">
        <div className="motion-viewport" ref={viewport}><canvas ref={canvas} /></div>
      </div>
      <FloatingDock />
      <main>
        <HeroTerminal />
        <ProjectsSection />
        <PhilosophySection />
      </main>
      <ContactFooter paused={paused} onToggleMotion={() => setPaused(value => !value)} />
    </div>
  );
};
export default Index;
