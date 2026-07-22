import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-section-bg">
      <div className="container-px">
        <SectionHeading
          eyebrow="Experience"
          title="Professional timeline"
          description="Roles where I shipped production software, collaborated across teams, and owned measurable outcomes."
        />

        <div className="mt-12 space-y-6">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} as="article" delay={i * 0.08}>
              <div className="card-base p-6 sm:p-8 hover:shadow-card-hover">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-heading text-xl text-primary-text">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-sm text-secondary-text">
                    {exp.duration}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-secondary-text"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
