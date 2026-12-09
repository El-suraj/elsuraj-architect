const ContactFooter = () => (
  <footer id="contact" className="px-5 sm:px-6 pt-16 pb-32 md:pt-24">
    <div className="glass-elevated rounded-2xl max-w-6xl mx-auto p-6 sm:p-12">
      <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">Contact</p>
      <h2 className="text-4xl font-display font-bold tracking-tight">Have a project in mind?</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground text-lg">For freelance work, tell me what your team does today and what you want to make easier. For software roles, reach out on LinkedIn.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="bg-primary text-primary-foreground font-semibold px-5 py-3 rounded-full hover:opacity-90" href="https://wa.me/2347078169176">Business WhatsApp</a>
        <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" href="https://www.linkedin.com/in/surajo-hussaini-13757225b">LinkedIn</a>
        <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" href="https://github.com/El-suraj">GitHub</a>
        <a className="glass font-semibold px-5 py-3 rounded-full hover:text-primary" aria-label="X profile: @_elsuraj" href="https://x.com/_elsuraj">X</a>
      </div>
      <p className="text-sm text-muted-foreground mt-8">© {new Date().getFullYear()} Surajo Hussaini</p>
    </div>
  </footer>
);
export default ContactFooter;
