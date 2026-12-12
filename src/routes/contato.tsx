import { createFileRoute } from "@tanstack/react-router";
import { Clock, MessageCircle, Shield } from "lucide-react";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Fire TV Stick — Suporte Humano no WhatsApp";
const DESCRIPTION =
  "Fale com o suporte do IPTV Fire TV Stick pelo WhatsApp. Atendimento humano todos os dias para teste grátis, código do Downloader, assinatura e renovação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: SITE_NAME,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const channels = [
    {
      icon: MessageCircle,
      title: "Teste Grátis e Assinatura",
      desc: "Quer receber o código do Downloader e testar no seu Fire TV Stick antes de assinar? Fale agora com um atendente.",
      keyword: "Teste e Assinatura IPTV Fire TV Stick",
    },
    {
      icon: Clock,
      title: "Renovação Expressa",
      desc: "Sua assinatura está perto do vencimento? Renove no mesmo usuário mantendo seus canais favoritos e ajustes salvos.",
      keyword: "Renovação IPTV Fire TV Stick",
    },
    {
      icon: Shield,
      title: "Suporte Técnico Fire OS",
      desc: "Precisa liberar Opções de Desenvolvedor, escolher um player mais leve ou limpar cache? Ajudamos passo a passo por print.",
      keyword: "Suporte Técnico IPTV Fire TV Stick",
    },
  ];

  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Atendimento Humano"
          title={
            <>
              Fale com a equipe{" "}
              <span className="flame-gradient-text">IPTV Fire TV Stick</span>
            </>
          }
          description="Atendimento direto pelo WhatsApp com especialistas em Amazon Fire TV Stick Lite, HD, 4K, 4K Max e Fire TV Cube todos os dias."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {channels.map(({ icon: Icon, title, desc, keyword }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-violet-500/22 bg-[#181624] p-7 transition-all hover:border-[#FF5A1F]/45"
            >
              <div className="grid size-11 place-items-center rounded-xl border border-violet-500/25 bg-[#0E0D14] text-[#FF5A1F]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#F4F3FA]">{title}</h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A4A0BA]">{desc}</p>
              <div className="mt-6">
                <WhatsAppButton
                  keyword={keyword}
                  label="Chamar no WhatsApp"
                  variant="whatsapp"
                  size="sm"
                  className="w-full"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-violet-500/25 bg-[#181624] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA]">
            Atendimento diário • Resposta rápida
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
