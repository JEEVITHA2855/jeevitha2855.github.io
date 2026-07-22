import { aboutHighlights, profile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Check } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="About"
          title="Engineer focused on backend systems and applied AI"
          description="I build software that is reliable, maintainable, and pragmatic — turning ambiguous problems into clean systems that scale."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="text-base leading-relaxed text-secondary-text">
              I am a Software Engineer with a B.Tech in Artificial Intelligence
              and Data Science from Bannari Amman Institute of Technology. My
              work spans backend development, AI applications, and cloud-native
              systems — from designing REST APIs to deploying transformer
              models in production.
            </p>
            <p className="mt-4 text-base leading-relaxed text-secondary-text">
              I care about clean architecture, measurable performance, and
              shipping software that solves real problems.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-card border border-border bg-card px-4 py-3 shadow-card"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm text-primary-text">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
