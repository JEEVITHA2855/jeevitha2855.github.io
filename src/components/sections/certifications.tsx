import { certifications } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-section-bg">
      <div className="container-px">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & continuous learning"
          description="Verified foundations across AI, programming, and cloud platforms."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.05}>
              <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-section-bg text-accent">
                  <Award className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-heading text-base text-primary-text">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-secondary-text">{cert.issuer}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
