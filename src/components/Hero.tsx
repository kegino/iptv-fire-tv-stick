import { Cpu, Download, Mic, ShieldCheck, Star, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const FIRE_MODELS = [
  "Fire TV Stick Lite",
  "Fire TV Stick HD",
  "Fire TV Stick 4K",
  "Fire TV Stick 4K Max",
  "Fire TV Cube",
];

const HARDWARE_BADGES = [
  { icon: Cpu, label: "H265 4K HDR", sub: "Baixo consumo de banda" },
  { icon: Mic, label: "Controle Alexa", sub: "Navegação fluida" },
  { icon: Zap, label: "Zero Travamento", sub: "CDN Brasil dedicada" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-violet-500/15 pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div
        className="pointer-events-none absolute inset-0 tech-grid-surface opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[460px] rounded-full bg-[#FF5A1F]/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/14 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 columns: Model chips + AIDA Copy + CTAs + Social Proof */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              {FIRE_MODELS.map((model) => (
                <span
                  key={model}
                  className="inline-flex items-center gap-1.5 rounded-md border border-violet-500/25 bg-[#181624] px-2.5 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]"
                >
                  <span className="size-1.5 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
                  {model}
                </span>
              ))}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F4F3FA] sm:text-5xl lg:text-[3.35rem]">
              <span className="flame-gradient-text">IPTV Fire TV Stick</span> em 4K HDR sem
              travamentos
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A4A0BA] sm:text-lg">
              Transforme seu Amazon Fire Stick em uma central completa com{" "}
              <strong className="font-semibold text-[#F4F3FA]">
                35.000+ canais ao vivo, filmes, séries e esportes
              </strong>
              . Você instala pelo aplicativo <strong className="text-[#F4F3FA]">Downloader</strong>{" "}
              em menos de 2 minutos com nosso código direto e suporte passo a passo por print no
              WhatsApp.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Fire TV Stick"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Fire TV Stick"
                label="Assinar Agora"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              />
            </div>

            {/* Social proof bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border border-violet-500/20 bg-[#181624]/85 px-4 py-3.5">
              <div className="flex items-center gap-1.5">
                <div className="flex text-[#FF5A1F]" role="img" aria-label="Avaliação 4,9 de 5 estrelas">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-display text-sm font-bold text-[#F4F3FA]">4,9/5</span>
              </div>
              <span className="hidden h-4 w-px bg-violet-500/25 sm:inline-block" aria-hidden="true" />
              <div className="flex items-center gap-2 text-xs text-[#A4A0BA] sm:text-sm">
                <ShieldCheck className="size-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#F4F3FA]">
                    Mais de 8.700 Fire TV Sticks configurados
                  </strong>{" "}
                  no Brasil
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 columns: Glowing violet/orange rimmed 16:9 hardware showcase card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-gradient-to-br from-[#FF5A1F]/45 via-[#8B5CF6]/40 to-[#FF5A1F]/25 p-[1.5px] shadow-[0_24px_70px_-24px_rgba(139,92,246,0.5)]">
              <div className="relative overflow-hidden rounded-[15px] bg-[#141220]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={heroBg}
                    alt="Amazon Fire TV Stick rodando IPTV em qualidade 4K HDR sem travamentos"
                    title="IPTV Fire TV Stick em 4K HDR com instalação via Downloader"
                    width={1920}
                    height={1080}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0E0D14] via-[#0E0D14]/25 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Floating Downloader Badge */}
                  <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/45 bg-[#0E0D14]/90 px-3.5 py-1.5 backdrop-blur-md">
                    <Download className="size-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#F4F3FA]">
                      Instalação via Downloader • Suporte Passo a Passo
                    </span>
                  </div>

                  {/* Bottom live spec pill */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-500/25 bg-[#0E0D14]/85 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="relative flex size-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                        <span className="relative inline-flex size-2.5 rounded-full bg-[#22C55E]" />
                      </span>
                      <span className="text-xs font-semibold text-[#F4F3FA]">
                        Player Leve Fire OS • Ativação em 2 min
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#FF5A1F]">
                      35.000+ CANAIS & VOD
                    </span>
                  </div>
                </div>

                {/* 3 Hardware Badges Row */}
                <div className="grid grid-cols-3 divide-x divide-violet-500/15 border-t border-violet-500/20 bg-[#181624]">
                  {HARDWARE_BADGES.map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="flex flex-col items-center px-2.5 py-3.5 text-center sm:px-4">
                      <Icon className="size-4 text-[#FF5A1F]" aria-hidden="true" />
                      <span className="mt-1.5 font-display text-xs font-bold text-[#F4F3FA] sm:text-sm">
                        {label}
                      </span>
                      <span className="mt-0.5 hidden text-[11px] text-[#A4A0BA] sm:block">
                        {sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
