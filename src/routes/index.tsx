import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  Download,
  Gauge,
  Headset,
  Mic,
  MonitorPlay,
  Sparkles,
  Tv2
        } from "lucide-react";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HOME_FAQ } from "@/content/faq";
import { POSTS } from "@/content/posts";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "IPTV Fire TV Stick — Instalação em 2 Min via Downloader | 4K HDR";
const DESCRIPTION =
  "IPTV Fire TV Stick sem travar: 35.000+ canais ao vivo, filmes, séries e esportes em 4K HDR. Instale via Downloader em 2 minutos no Fire Stick Lite, HD, 4K ou 4K Max. Teste grátis no WhatsApp.";

const FIRE_ADVANTAGES = [
  {
    icon: Download,
    tag: "DOWNLOADER",
    title: "Downloader em 2 minutos",
    desc: "Você baixa o Downloader na Amazon Appstore, digita o código curto que enviamos e instala o player leve sem precisar de computador."
        },
  {
    icon: Gauge,
    tag: "FIRE OS LEVE",
    title: "Leve no Fire Stick Lite",
    desc: "Player enxuto com decodificação por hardware e codec H265 para rodar liso mesmo no Fire TV Stick Lite de 1 GB de RAM."
        },
  {
    icon: Sparkles,
    tag: "ULTRA HD",
    title: "4K HDR no 4K e 4K Max",
    desc: "Aproveite Wi-Fi 6E, Dolby Vision e 60 fps reais no futebol e cinema com rotas dedicadas no Brasil e zero engasgo."
        },
  {
    icon: Tv2,
    tag: "CATÁLOGO COMPLETO",
    title: "35.000+ canais e VOD",
    desc: "Canais abertos, fechados, esportes, pay-per-view, filmes lançamentos, séries dubladas e legendadas, desenhos e adulto (+18)."
        },
  {
    icon: Mic,
    tag: "CONTROLE ALEXA",
    title: "Troca rápida no controle Alexa",
    desc: "Interface feita sob medida para o direcional do controle Fire TV: guia EPG claro, favoritos com 1 clique e zapping instantâneo."
        },
  {
    icon: Headset,
    tag: "SUPORTE POR PRINT",
    title: "Suporte humano por print",
    desc: "Nossa equipe acompanha sua instalação passo a passo com prints reais do Fire OS todos os dias no WhatsApp."
        },
];

const DOWNLOADER_STEPS = [
  {
    step: "01",
    code: "APPSTORE",
    title: "Instale o app Downloader na loja Amazon",
    desc: "No seu Fire TV Stick, clique na lupa, procure por 'Downloader', faça o download gratuito e ative a permissão nas Opções de Desenvolvedor."
        },
  {
    step: "02",
    code: "CÓDIGO DIRETO",
    title: "Digite o código do player que enviamos no WhatsApp",
    desc: "Abra o Downloader, informe o código numérico curto que enviamos conforme seu modelo (Lite, HD, 4K ou 4K Max) e conclua a instalação em segundos."
        },
  {
    step: "03",
    code: "PLAY EM 4K",
    title: "Insira seu acesso e assista em 4K HDR",
    desc: "Coloque usuário e senha do seu teste grátis ou plano ativo e aproveite mais de 35.000 canais ao vivo, filmes, séries e esportes sem travar."
        },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${SITE_NAME} — Lista IPTV 4K HDR`,
  description: DESCRIPTION,
  brand: { "@type": "Brand", name: SITE_NAME },
  image: `${SITE_URL}/og-image.webp`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "8015",
    bestRating: "5",
    worstRating: "1",
  },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "BRL",
    lowPrice: "35.00",
    highPrice: "300.00",
    offerCount: String(PLANS.length),
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/planos`
        }
        };

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        };

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/" }),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(productSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ]
        }),
  component: HomePage
        });

function HomePage() {
  const featuredPosts = POSTS.slice(0, 3);

  return (
    <div>
      {/* 1. Hardware Split-View Hero */}
      <Hero />

      {/* 2. Fire OS Advantage Matrix */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engenharia para Fire OS"
            title={
              <>
                Por que nossa lista roda tão lisa no{" "}
                <span className="flame-gradient-text">Amazon Fire TV Stick</span>
              </>
            }
            description="Ajustamos codecs, players e servidores pensando nas especificações reais de memória RAM, armazenamento e Wi-Fi de cada geração do Fire Stick."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FIRE_ADVANTAGES.map(({ icon: Icon, tag, title, desc }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-violet-500/22 bg-[#181624] p-6 transition-all duration-250 hover:-translate-y-1 hover:border-[#FF5A1F]/45"
              >
                {/* Violet/Orange gradient top accent line */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FF5A1F] via-[#8B5CF6] to-transparent opacity-80 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <div className="grid size-11 place-items-center rounded-xl border border-violet-500/25 bg-[#0E0D14] text-[#FF5A1F]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#A78BFA]">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F4F3FA]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A4A0BA]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Plans Section */}
      <section
        id="planos"
        className="border-y border-violet-500/15 bg-[#12101C]/75 py-16 sm:py-24"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Fire TV Stick"
            title={
              <>
                Escolha seu plano e ative{" "}
                <span className="flame-gradient-text">hoje mesmo</span>
              </>
            }
            description="Todos os planos liberam o mesmo pacote completo com 35.000+ canais, filmes, séries, esportes 4K HDR e suporte humano de instalação via Downloader."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Downloader 3-Step Setup Flow */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Instalação Rápida"
            title={
              <>
                Configure seu Fire Stick em{" "}
                <span className="flame-gradient-text">3 passos pelo Downloader</span>
              </>
            }
            description="Sem cabos extras, sem computador e sem complicação. Em menos de 2 minutos você sai da tela inicial da Amazon direto para seus canais em 4K."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {DOWNLOADER_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-violet-500/22 bg-[#181624] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A1F] to-[#8B5CF6] font-display text-lg font-bold text-white">
                    {item.step}
                  </span>
                  <span className="rounded-md border border-violet-500/25 bg-[#0E0D14] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C4B5FD]">
                    {item.code}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F4F3FA]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A4A0BA]">{item.desc}</p>
                {idx < DOWNLOADER_STEPS.length - 1 && (
                  <div
                    className="pointer-events-none hidden lg:block absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-violet-500/30 bg-[#0E0D14] p-1.5 text-[#FF5A1F]"
                    aria-hidden="true"
                  >
                    <ArrowRight className="size-4" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#A4A0BA]">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-[#181624] px-4 py-2">
              <Cpu className="size-4 text-[#FF5A1F]" aria-hidden="true" />
              Compatível com Fire OS 6, 7 e 8
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-[#181624] px-4 py-2">
              <MonitorPlay className="size-4 text-[#8B5CF6]" aria-hidden="true" />
              Protocolos M3U, HLS, MPEGTS, RTMP e MAG
            </span>
          </div>
        </div>
      </section>

      {/* 5. Violet-to-Orange Gradient CTA Banner */}
      <section className="py-6 sm:py-10">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#6D28D9] via-[#9333EA] to-[#FF5A1F] p-[1.5px] shadow-[0_24px_70px_-24px_rgba(255,90,31,0.5)]">
            <div className="relative overflow-hidden rounded-[22.5px] bg-gradient-to-br from-[#231538] via-[#1C142B] to-[#2B1516] px-6 py-12 sm:px-12 sm:py-16">
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-[#FF5A1F]/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-16 -bottom-16 size-72 rounded-full bg-[#8B5CF6]/25 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A4C]">
                  Teste grátis sem cartão • Ativação em 2 minutos
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F3FA] sm:text-4xl">
                  Quer testar agora no seu Amazon Fire TV Stick?
                </h2>
                <p className="mt-4 text-base text-[#D6D2EA] sm:text-lg">
                  Chame nossa equipe no WhatsApp, receba o código do Downloader e valide os 35.000+
                  canais, filmes e jogos em 4K direto na sua TV antes de assinar.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <WhatsAppButton
                    keyword="Teste Grátis IPTV Fire TV Stick"
                    label="Fazer Teste Grátis"
                    variant="whatsapp"
                    size="lg"
                  />
                  <WhatsAppButton
                    href={CHECKOUT_URL}
                    keyword="Assinar Agora IPTV Fire TV Stick"
                    label="Assinar Agora"
                    variant="primary"
                    size="lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas sobre Fire OS"
            title={
              <>
                Perguntas frequentes sobre{" "}
                <span className="flame-gradient-text">IPTV no Fire TV Stick</span>
              </>
            }
            description="Respostas diretas sobre Opções de Desenvolvedor, Downloader, limpeza de cache e ajustes de imagem no Fire Stick 4K Max."
          />

          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4B5FD] hover:text-[#FF5A1F] transition-colors"
            >
              Ver todas as perguntas frequentes
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Latest Fire TV Stick Guides (Internal Linking for Semantic Hub) */}
      <section className="border-t border-violet-500/15 bg-[#12101C]/60 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Central de Tutoriais"
              title="Guias práticos para Amazon Fire Stick"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5A1F] hover:underline"
            >
              Ver todos os artigos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-violet-500/22 bg-[#181624] transition-all hover:-translate-y-1 hover:border-[#FF5A1F]/45"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0E0D14]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF5A1F]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F4F3FA] group-hover:text-[#FF5A1F] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#A4A0BA]">{post.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
