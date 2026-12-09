const principles = [
  ["Map the real workflow", "Start with the people doing the work, the handoffs between them, and the places they have to enter the same information twice."],
  ["Design for the exceptions", "Think through partial payments, repeat approvals and who can see what, not just the ideal path."],
  ["Verify the full loop", "Test the workflow from the interface through the database, then check what the next person in the process actually sees."],
];
const PhilosophySection = () => (
  <section id="process" className="px-5 sm:px-6 py-12 md:py-20">
    <div className="max-w-6xl mx-auto">
      <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">How I work</p>
      <h2 className="text-4xl font-display font-bold tracking-tight mb-7">Start with the handoff.</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {principles.map(([title, body]) => <article key={title} className="glass rounded-2xl p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="text-muted-foreground leading-relaxed mt-3">{body}</p></article>)}
      </div>
    </div>
  </section>
);
export default PhilosophySection;
