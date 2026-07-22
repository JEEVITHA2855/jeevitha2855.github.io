"use client";

import { useState } from "react";
import { Mail, MapPin, Linkedin, Github, Send, CircleCheck as CheckCircle2 } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: "LinkedIn", value: "in/jeevitha2805", href: "https://www.linkedin.com/in/jeevitha2805/" },
    { icon: Github, label: "GitHub", value: "@JEEVITHA2855", href: "https://github.com/JEEVITHA2855" },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Open to software engineering roles and meaningful collaborations. Reach out and I'll respond promptly."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <ul className="space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="card-base flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-section-bg text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-text">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm text-primary-text">{item.value}</p>
                    </div>
                  </div>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="card-base p-6 sm:p-8"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-success" />
                  <h3 className="mt-4 font-heading text-xl text-primary-text">
                    Message ready to send
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-secondary-text">
                    Your email client should have opened. If not, reach me directly
                    at {profile.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-medium text-accent hover:text-accent-hover"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <Field label="Name">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Message">
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the role or project..."
                      className={cn(inputClass, "resize-none")}
                    />
                  </Field>
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-card-hover"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-section-bg px-4 py-3 text-sm text-primary-text placeholder:text-secondary-text/60 transition-colors focus:border-accent/50 focus:bg-card focus:outline-none focus:ring-2 focus:ring-accent/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-secondary-text">
        {label}
      </span>
      {children}
    </label>
  );
}
