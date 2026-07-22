import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="text-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl sm:text-4xl text-primary-text text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-secondary-text leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
