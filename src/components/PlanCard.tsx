import { Check, Flame } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  numericPrice: string;
  period: string;
  perMonthNote: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ canais ao vivo no Fire TV Stick",
  "Filmes e séries atualizados todos os dias",
  "Qualidade 4K HDR, Full HD, HD e SD",
  "Futebol, esportes ao vivo e pay-per-view",
  "Desenhos, canais infantis e documentários",
  "Categoria Adulto (+18) com senha opcional",
  "Conteúdos dublados e legendados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Instalação via Downloader com suporte humano",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    numericPrice: "35.00",
    period: "1 mês de acesso completo",
    perMonthNote: "Sem fidelidade • Renove quando quiser",
    keyword: "Plano Mensal IPTV Fire TV Stick",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    numericPrice: "90.00",
    period: "3 meses de acesso completo",
    perMonthNote: "Equivalente a R$33,33/mês",
    keyword: "Plano Trimestral IPTV Fire TV Stick",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    numericPrice: "170.00",
    period: "6 meses de acesso completo",
    perMonthNote: "Equivalente a R$28,33/mês",
    keyword: "Plano Semestral IPTV Fire TV Stick",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    numericPrice: "280.00",
    period: "12 meses de acesso completo",
    perMonthNote: "Equivalente a R$25,00/mês • Economize R$120",
    keyword: "Plano Anual IPTV Fire TV Stick",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-[#FF5A1F]/65 bg-gradient-to-b from-[#26192C] via-[#181624] to-[#141220] shadow-[0_22px_60px_-20px_rgba(255,90,31,0.55)]"
          : "border-violet-500/22 bg-[#181624] hover:border-violet-400/45 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.7)]",
      )}
    >
      {/* Top hairline accent bar */}
      <div
        className={cn(
          "absolute inset-x-6 top-0 h-[2px] rounded-full",
          plan.featured
            ? "bg-gradient-to-r from-[#FF5A1F] via-[#FF8A4C] to-[#8B5CF6]"
            : "bg-gradient-to-r from-violet-500/50 to-transparent",
        )}
        aria-hidden="true"
      />

      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#8B5CF6] px-3.5 py-1 text-xs font-bold text-white shadow-[0_8px_24px_-6px_rgba(255,90,31,0.7)]">
          <Flame className="size-3.5 fill-current" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-[#F4F3FA]">{plan.name}</h3>
          <span className="rounded-md border border-violet-500/25 bg-[#0E0D14] px-2 py-0.5 font-mono text-[11px] font-medium text-[#C4B5FD]">
            Fire OS Ready
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-4xl font-bold tracking-tight text-[#F4F3FA] tabular-nums sm:text-5xl">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-[#F4F3FA]/90">{plan.period}</p>
        <p className="mt-0.5 text-xs text-[#A4A0BA]">{plan.perMonthNote}</p>
      </header>

      <div className="my-5 h-px bg-violet-500/15" aria-hidden="true" />

      <ul className="flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-md",
                plan.featured
                  ? "bg-[#FF5A1F]/20 text-[#FF5A1F]"
                  : "bg-violet-500/20 text-[#A78BFA]",
              )}
              aria-hidden="true"
            >
              <Check className="size-3 stroke-[3]" />
            </span>
            <span className="text-[#A4A0BA] leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
          className="w-full"
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} IPTV Fire TV Stick`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
          className="w-full"
        />
      </div>
    </article>
  );
}
