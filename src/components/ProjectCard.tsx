import { ArrowRight, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Project } from "@/lib/projects";

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="glass-elevated rounded-2xl p-5 sm:p-7 flex flex-col gap-4 h-full">
    <div>
      <p className="text-sm font-mono text-primary mb-2">{project.stage}</p>
      <h3 className="text-2xl font-display font-bold tracking-tight">{project.title}</h3>
      <p className="mt-2 text-muted-foreground leading-relaxed">{project.summary}</p>
    </div>
    <div className="surface-elevated rounded-xl p-4">
      <p className="text-sm font-mono text-muted-foreground mb-3">Workflow</p>
      <ol className="space-y-2">
        {project.workflow.map((step, index) => (
          <li className="flex items-center gap-3 text-sm leading-snug" key={step}>
            <span aria-hidden="true" className="w-5 shrink-0 text-primary font-mono">0{index + 1}</span>{step}
          </li>
        ))}
      </ol>
    </div>
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {project.stack.map(tech => <li key={tech} className="rounded-full bg-secondary px-3 py-1 text-sm">{tech}</li>)}
    </ul>
    <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 items-center pt-2">
      <Dialog>
        <DialogTrigger className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4 py-2" aria-label={`Case study: ${project.title}`}>
          Case study <ArrowRight size={15} aria-hidden="true" />
        </DialogTrigger>
        <DialogContent className="w-[calc(100%-2rem)] max-w-xl max-h-[85dvh] overflow-y-auto rounded-xl">
          <DialogHeader>
            <p className="text-sm font-mono text-primary">{project.stage}</p>
            <DialogTitle className="text-3xl font-display">{project.title}</DialogTitle>
            <DialogDescription className="text-base">{project.summary}</DialogDescription>
          </DialogHeader>
          <dl className="space-y-4 leading-relaxed">
            {([["Problem",project.problem],["What I built",project.built],["What this shows",project.evidence]] as const).map(([heading, body]) => (
              <div key={heading}><dt className="font-semibold text-primary">{heading}</dt><dd className="mt-1">{body}</dd></div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
      {project.repo && <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline py-2" href={project.repo} aria-label={`Source code: ${project.title}`}><Github size={15} aria-hidden="true" /> Source</a>}
      {project.demo && <a className="text-sm underline underline-offset-4 py-2" href={project.demo}>Demo</a>}
    </div>
  </article>
);
export default ProjectCard;
