"use client";

import { motion } from "framer-motion";
import { FileText, ArrowRight, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-16"
    >
      <div className="container-px grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <p className="text-eyebrow">Portfolio</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight text-primary-text sm:text-5xl lg:text-6xl text-balance">
            {profile.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-body text-lg text-secondary-text">
            {profile.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-accent/60" />}
                <span>{role}</span>
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary-text">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={profile.resumeUrl} target="_blank" rel="noopener">
              <FileText className="h-4 w-4" />
              View Resume
            </Button>
            <Button href="#projects" variant="secondary">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-secondary-text">
            <MapPin className="h-4 w-4 text-accent" />
            {profile.location}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-border shadow-card">
            <img
              src="/portfolio_profile.jpg"
              alt={profile.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
