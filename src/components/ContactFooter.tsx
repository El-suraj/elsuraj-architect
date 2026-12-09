import { useEffect, useState, type FormEvent } from "react";
import DevWorkspace from "./portfolio-motion/DevWorkspace";

const whatsapp = "https://wa.me/2347078169176";

const ContactFooter = ({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(prefersReduced.matches);
    sync();
    prefersReduced.addEventListener("change", sync);
    return () => prefersReduced.removeEventListener("change", sync);
  }, []);

  const openDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();
    if (!name || !brief) {
      const field = form.elements.namedItem(name ? "brief" : "name") as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(name ? "Tell me a little about your project." : "Enter your name.");
      field.reportValidity();
      return;
    }
    const draft = `Hi Elsuraj, I’m ${name}.\n\n${brief}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(draft)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <footer id="contact" className="px-5 sm:px-6 pt-16 pb-32 md:pt-24">
      <div className="glass-elevated rounded-2xl max-w-6xl mx-auto p-6 sm:p-12 contact-motion-panel">
        <DevWorkspace />
        <div className="contact-motion-copy">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">Contact</p>
          <h2 className="text-4xl font-display font-bold tracking-tight">Have a project in mind?</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground text-lg">For freelance work, tell me what your team does today and what you want to make easier. For software roles, reach out on LinkedIn.</p>
          <form className="contact-motion-form" onSubmit={openDraft}>
            <label>Your name<input name="name" autoComplete="name" maxLength={80} required placeholder="Jane Doe" onInput={event => event.currentTarget.setCustomValidity("")} /></label>
            <label>What are you building?<textarea name="brief" maxLength={650} required placeholder="Tell me what you do today and what you’d like to improve." onInput={event => event.currentTarget.setCustomValidity("")} /></label>
            <button type="submit">Continue on WhatsApp ↗︎</button>
            <p>Opens WhatsApp with your draft. Nothing is sent until you hit Send there.</p>
          </form>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="bg-primary text-primary-foreground font-semibold px-5 py-3 rounded-full hover:opacity-90" href={whatsapp}>Business WhatsApp</a>
            <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" href="https://www.linkedin.com/in/surajo-hussaini-13757225b">LinkedIn</a>
            <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" href="https://github.com/El-suraj">GitHub</a>
            <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" aria-label="X profile: @_elsuraj" href="https://x.com/_elsuraj">X</a>
          </div>
          <div className="mt-5">
            <button type="button" className="motion-switch" hidden={reduced} aria-pressed={paused} onClick={onToggleMotion}>{paused ? "Resume motion" : "Pause motion"}</button>
          </div>
          <p className="text-sm text-muted-foreground mt-8">© {new Date().getFullYear()} Surajo Hussaini</p>
        </div>
      </div>
    </footer>
  );
};
export default ContactFooter;
