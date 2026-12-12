import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  as = "h2",
  className,
}: Props) {
  const Heading = as;
  return (
    <div className={cn(center ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-[#181624] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]",
            center && "mx-auto",
          )}
        >
          <span className="size-1.5 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <Heading className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F3FA] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A4A0BA] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
