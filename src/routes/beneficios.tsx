import { createFileRoute } from "@tanstack/react-router";
import {
  Cpu,
  Download,
  Film,
  Gauge,
  Headset,
  Lock,
  Mic,
  Radio,
  Trophy,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV no Fire TV Stick — H265, 4K HDR e Players Leves";
const DESCRIPTION =
  "Descubra as vantagens técnicas do IPTV Fire TV Stick: compressão H265 sem travar no Lite, 4K HDR no 4K Max, 35.000+ canais, VOD atualizado e suporte humano por print.";

const BENEFITS = [
  {
    icon: Cpu,
    badge: "CODEC H265",
    title: "Servidores H265 otimizados para Fire OS",
    desc: "Redução de até 45% no consumo de banda com mais nitidez em movimento, evitando buffering em jogos de futebol mesmo em redes Wi-Fi domésticas.",
  },
  {
    icon: Gauge,
    badge: "BAIXA RAM",
    title: "Desempenho fluido no Fire TV Stick Lite",
    desc: "Indicamos players leves com decodificação por hardware (HW) para não sobrecarregar o 1 GB de RAM dos modelos Lite e HD.",
  },
  {
    icon: Download,
    badge: "2 MINUTOS",
    title: "Instalação expressa pelo Downloader",
    desc: "Nada de digitar endereços gigantes no controle remoto. Você usa nosso código numérico curto no app Downloader da loja Amazon.",
  },
  {
    icon: Trophy,
    badge: "60 FPS",
    title: "Futebol, lutas e esportes ao vivo",
    desc: "Acompanhe Brasileirão, Libertadores, Champions League, NBA, Fórmula 1 e canais pay-per-view com baixa latência e rotas dedicadas no Brasil.",
  },
  {
    icon: Film,
    badge: "VOD DIÁRIO",
    title: "Filmes e séries dublados e legendados",
    desc: "Catálogo sob demanda atualizado diariamente com lançamentos de cinema, séries completas, novelas, documentários e desenhos infantis.",
  },
  {
    icon: Mic,
    badge: "ALEXA READY",
    title: "Controle remoto 100% integrado",
    desc: "Navegação desenhada para o direcional e atalhos do controle Alexa, com EPG (guia de TV), lista de favoritos e histórico de episódios.",
  },
  {
    icon: Radio,
    badge: "MULTI-PROTOCOLO",
    title: "M3U, HLS, MPEGTS, RTMP e MAG",
    desc: "Total flexibilidade para usar nos melhores players de Fire OS (como TiviMate, XCIPTV, Smarters e IBO) e também em outros dispositivos.",
  },
  {
    icon: Lock,
    badge: "CONTROLE PARENTAL",
    title: "Categoria Adulto (+18) protegida por PIN",
    desc: "Bloqueie canais e pastas sensíveis com senha numérica de 4 dígitos para deixar o Fire TV Stick seguro para toda a família.",
  },
  {
    icon: Headset,
    badge: "ATENDIMENTO REAL",
    title: "Suporte humano passo a passo no WhatsApp",
    desc: "Equipe brasileira disponível todos os dias com prints exatos do Fire OS para ajudar na instalação, limpeza de cache e renovação.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Vantagens no Fire OS"
          title={
            <>
              O máximo de performance do seu{" "}
              <span className="flame-gradient-text">Amazon Fire TV Stick</span>
            </>
          }
          description="Mais do que uma lista grande: unimos infraestrutura de baixa latência no Brasil, players sob medida para Fire OS e atendimento humano de verdade."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, badge, title, desc }) => (
            <article
              key={title}
              className="relative overflow-hidden rounded-2xl border border-violet-500/22 bg-[#181624] p-6 transition-all hover:-translate-y-1 hover:border-[#FF5A1F]/45"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FF5A1F] via-[#8B5CF6] to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <div className="grid size-11 place-items-center rounded-xl border border-violet-500/25 bg-[#0E0D14] text-[#FF5A1F]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#A78BFA]">{badge}</span>
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#F4F3FA]">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A4A0BA]">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[#FF5A1F]/35 bg-gradient-to-r from-[#231538] via-[#181624] to-[#2B1516] p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            Comprove cada benefício direto na sua TV
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#A4A0BA] sm:text-base">
            Solicite agora seu teste grátis pelo WhatsApp e veja a fluidez do IPTV Fire TV Stick
            sem compromisso.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV Fire TV Stick"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Fire TV Stick"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
