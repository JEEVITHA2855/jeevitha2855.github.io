import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Github, Layers, CircleAlert as AlertCircle } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="section-pad bg-section-bg">
      <div className="container-px">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="A few systems I designed and built end to end — from architecture to deployment."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} as="article" delay={i * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card-base group h-full overflow-hidden hover:-translate-y-1 hover:shadow-card-hover">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-2xl text-primary-text">
              {project.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-accent">
              {project.tagline}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-secondary-text">
          {project.description}
        </p>

        <div className="mt-6 space-y-4">
          <Detail icon={Layers} label="Architecture" text={project.architecture} />
          <Detail icon={AlertCircle} label="Challenges" text={project.challenges} />
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-text">
            Features
          </p>
          <ul className="mt-3 space-y-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 text-sm text-secondary-text"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-text">
            Tech Stack
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border bg-section-bg px-3 py-1 text-xs font-medium text-primary-text"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-border pt-6">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-text transition-colors hover:text-accent"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  text,
}: {
  icon: typeof Layers;
  label: string;
  text: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-section-bg text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-text">
          {label}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-secondary-text">{text}</p>
      </div>
    </div>
  );
}
