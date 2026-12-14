import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost" | "violet";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer";

const variants = {
  primary:
    "bg-gradient-to-r from-[#FF5A1F] to-[#EA4314] text-white shadow-[0_10px_28px_-10px_rgba(255,90,31,0.65)] hover:brightness-110",
  violet:
    "bg-[#8B5CF6] text-white shadow-[0_10px_28px_-10px_rgba(139,92,246,0.6)] hover:brightness-110",
  secondary:
    "bg-[#221F33] text-[#F4F3FA] border border-violet-500/30 hover:border-[#FF5A1F]/50 hover:bg-[#2A2640]",
  whatsapp:
    "bg-[#22C55E] text-[#071A0E] font-bold shadow-[0_10px_26px_-10px_rgba(34,197,94,0.55)] hover:brightness-110",
  ghost:
    "text-[#F4F3FA] border border-violet-500/25 bg-[#181624]/80 hover:border-[#FF5A1F]/45 hover:bg-[#221F33]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Fire TV Stick",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} — ${keyword}`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
