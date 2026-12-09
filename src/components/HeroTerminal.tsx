const HeroTerminal = () => (
  <section id="home" className="relative overflow-hidden grain px-5 sm:px-6 pt-24 pb-14 md:pt-28 md:pb-24">
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/10 via-transparent to-glow-secondary/10" />
    <div className="relative max-w-6xl mx-auto grid items-center gap-9 lg:gap-14 lg:grid-cols-[1.65fr_1fr]">
      <div>
        <p className="text-primary text-sm font-mono tracking-widest uppercase mb-5">Surajo Hussaini · Elsuraj</p>
        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-display font-bold tracking-tighter leading-[1.06]">Software engineer for <span className="text-gradient">business workflows.</span></h1>
        <p className="text-muted-foreground mt-6 text-lg max-w-xl leading-relaxed">I build dashboards and web apps for teams that need to track shipments, review work, and keep payments straight.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#lab" className="bg-primary text-primary-foreground px-5 py-3 rounded-full font-semibold hover:opacity-90">View projects</a>
          <a href="#contact" className="glass px-5 py-3 rounded-full font-semibold hover:text-primary">Get in touch</a>
        </div>
        <p className="text-sm text-muted-foreground font-mono mt-6">React · Next.js · APIs · PostgreSQL</p>
      </div>
      <figure className="glass-elevated w-full max-w-[23rem] overflow-hidden rounded-2xl lg:justify-self-end">
        <div aria-hidden="true" className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="w-2.5 h-2.5 rounded-full bg-destructive/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-terminal-green/80" />
          <span className="text-muted-foreground text-sm font-mono ml-2">elsuraj / profile</span>
        </div>
        <img src="/surajo-hussaini.jpg" alt="Portrait of Surajo Hussaini" width={1376} height={1824}
          className="block w-full aspect-[1/1] sm:aspect-[4/5] object-cover object-[center_28%]" />
        <figcaption className="px-4 py-3 text-sm font-mono text-muted-foreground border-t border-border">Abuja, Nigeria · WAT</figcaption>
      </figure>
    </div>
  </section>
);
export default HeroTerminal;
