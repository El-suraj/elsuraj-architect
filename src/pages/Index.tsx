import FloatingDock from "@/components/FloatingDock";
import HeroTerminal from "@/components/HeroTerminal";
import ProjectsSection from "@/components/ProjectsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactFooter from "@/components/ContactFooter";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
    <FloatingDock />
    <main>
      <HeroTerminal />
      <ProjectsSection />
      <PhilosophySection />
    </main>
    <ContactFooter />
  </div>
);
export default Index;
