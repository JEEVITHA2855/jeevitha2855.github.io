import { codingProfiles, type CodingProfile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export function CodingProfiles() {
  return (
    <section id="profiles" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Where I build in public"
          description="Profiles across platforms — code, problem solving, and professional presence."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <ProfileCard profile={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileCard({ profile }: { profile: CodingProfile }) {
  return (
    <a href={profile.href} target="_blank" rel="noopener noreferrer" className="block h-full">
      <Card className="group h-full p-6 hover:-translate-y-1 hover:shadow-card-hover">
        <div className="flex items-center justify-between">
          <BrandIcon name={profile.icon} />
          <ArrowUpRight className="h-4 w-4 text-secondary-text transition-colors group-hover:text-accent" />
        </div>
        <h3 className="mt-5 font-heading text-lg text-primary-text">
          {profile.name}
        </h3>
        <p className="mt-1 text-sm text-secondary-text">{profile.handle}</p>
      </Card>
    </a>
  );
}

function BrandIcon({ name }: { name: CodingProfile["icon"] }) {
  const common = "h-8 w-8 text-primary-text";
  switch (name) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.42.36.79 1.07.79 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      );
    case "leetcode":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M13.48 11.17 8.3 3.63a.5.5 0 0 1 .41-.78h2.82a.5.5 0 0 1 .42.23l5.2 7.86a.5.5 0 0 1 0 .55l-5.2 7.86a.5.5 0 0 1-.42.23h-2.82a.5.5 0 0 1-.41-.78l5.18-7.62a.5.5 0 0 0 0-.59zM16.2 3.08a.5.5 0 0 0-.42-.23h-2.83a.5.5 0 0 0-.41.78l.36.54a.5.5 0 0 0 .42.22h1.06a.5.5 0 0 1 .42.78L9.6 12l4.8 7.27a.5.5 0 0 1-.42.78h-1.06a.5.5 0 0 0-.42.22l-.36.54a.5.5 0 0 0 .41.78h2.83a.5.5 0 0 0 .42-.23l5.2-7.86a.5.5 0 0 0 0-.55l-5.2-7.86zM7.8 20.92a.5.5 0 0 0 .42.23h2.83a.5.5 0 0 0 .41-.78L6.27 12.3a.5.5 0 0 1 0-.6l5.19-7.07a.5.5 0 0 0-.41-.78H8.22a.5.5 0 0 0-.42.23L2.6 11.94a.5.5 0 0 0 0 .55l5.2 7.86z" />
        </svg>
      );
    case "hackerrank":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm-1.5-6h-2v-3h-2v3h-2V8h2v3h2V8h2v8zm7-6h-4v2h3v2h-3v2h4v2h-6V8h6v2z" />
        </svg>
      );
  }
}
