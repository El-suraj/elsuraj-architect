import { useState } from "react";
import { archive, categories, projects, type Category } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

const ProjectsSection = () => {
  const [category, setCategory] = useState<Category>("All");
  const featured = projects.filter(project => project.featured);
  const filtered = projects.filter(project => !project.featured && (category === "All" || project.category === category));

  return (
    <section id="lab" aria-labelledby="lab-title" className="py-16 md:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">Portfolio</p>
          <h2 id="lab-title" className="text-4xl md:text-5xl font-display font-bold tracking-tight">The Lab</h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl">Start with three systems that show how I build: a logistics pilot, a complaints desk and a marketplace wallet.</p>
        </header>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
        <h3 id="project-index" className="text-3xl font-display font-bold tracking-tight mt-16">Project index</h3>
        <p className="text-muted-foreground mt-2">Explore more work, from voice AI to civic data and blockchain.</p>
        <div className="flex flex-wrap gap-2 my-6" role="group" aria-label="Filter projects">
          {categories.map(option => (
            <button key={option} type="button" aria-pressed={option === category} onClick={() => setCategory(option)}
              className={`rounded-full px-4 py-2.5 border text-sm transition-colors ${option === category ? "bg-primary text-primary-foreground border-primary" : "bg-secondary/40 border-border hover:border-primary"}`}>
              {option}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{filtered.length} projects shown</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" aria-labelledby="project-index">
          {filtered.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
        <details className="glass rounded-2xl p-5 sm:p-7 mt-8">
          <summary className="font-semibold text-lg cursor-pointer">Earlier builds and experiments ({archive.length})</summary>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-5">
            {archive.map(repo => <li className="min-w-0 flex flex-wrap gap-x-2 items-baseline" key={repo.name}><a className="break-all text-primary hover:underline" href={repo.url}>{repo.name}</a>{repo.language && <span className="text-sm text-muted-foreground">{repo.language}</span>}</li>)}
          </ul>
        </details>
      </div>
    </section>
  );
};
export default ProjectsSection;
