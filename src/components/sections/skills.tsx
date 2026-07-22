import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to build and ship"
          description="A focused toolkit across languages, backend, data, cloud, and AI — chosen for reliability over novelty."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={i * 0.05}>
                <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-section-bg text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-lg text-primary-text">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border bg-section-bg px-3 py-1.5 text-sm text-primary-text"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
