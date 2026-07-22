import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  const socials = [
    { icon: Github, href: "https://github.com/JEEVITHA2855", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/jeevitha2805/", label: "LinkedIn" },
    { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
  ];

  return (
    <footer className="border-t border-border bg-section-bg">
      <div className="container-px flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className="font-heading text-lg font-semibold text-primary-text"
          >
            Jeevitha<span className="text-accent">.</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-secondary-text transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <p className="text-sm text-secondary-text">
          © {new Date().getFullYear()} Jeevitha S
        </p>
      </div>
    </footer>
  );
}
