import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-xl border transition-all duration-200 overflow-hidden bg-[#181624]",
              isOpen
                ? "border-[#FF5A1F]/45 shadow-[0_12px_32px_-16px_rgba(255,90,31,0.3)]"
                : "border-violet-500/20 hover:border-violet-500/40",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-white/[0.02] cursor-pointer"
            >
              <span className="font-display text-base font-semibold text-[#F4F3FA] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-lg border transition-colors",
                  isOpen
                    ? "border-[#FF5A1F]/50 bg-[#FF5A1F]/15 text-[#FF5A1F]"
                    : "border-violet-500/25 bg-[#221F33] text-[#A4A0BA]",
                )}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-violet-500/15 px-5 py-4 text-sm leading-relaxed text-[#A4A0BA] sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
