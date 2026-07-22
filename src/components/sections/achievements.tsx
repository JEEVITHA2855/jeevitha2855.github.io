import { achievements } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export function Achievements() {
  return (
    <section id="achievements" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition & milestones"
          description="Competitive outcomes and programs that reflect consistent effort and craft."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-section-bg text-accent">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                    {item.label}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg text-primary-text">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-secondary-text">
                  {item.subtitle}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
