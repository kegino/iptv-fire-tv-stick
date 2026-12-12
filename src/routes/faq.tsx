import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FULL_FAQ } from "@/content/faq";

const TITLE = "FAQ IPTV Fire TV Stick — Downloader, Opções de Desenvolvedor e 4K";
const DESCRIPTION =
  "Tire todas as dúvidas sobre IPTV no Amazon Fire TV Stick: como instalar via Downloader, liberar fontes desconhecidas, limpar cache, planos e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Perguntas Frequentes" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Central de Ajuda Fire OS"
          title={
            <>
              Perguntas frequentes sobre{" "}
              <span className="flame-gradient-text">IPTV Fire TV Stick</span>
            </>
          }
          description="Tudo o que você precisa saber sobre instalação via Downloader, Fire OS atualizado, modelos compatíveis, velocidade de internet e assinatura."
        />

        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-violet-500/25 bg-[#181624] p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-[#F4F3FA]">
            Ainda ficou com alguma dúvida sobre seu Fire Stick?
          </h2>
          <p className="mt-2.5 text-sm text-[#A4A0BA] sm:text-base">
            Envie uma foto da tela da sua TV no WhatsApp e nossa equipe ajuda passo a passo.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Suporte FAQ IPTV Fire TV Stick"
              label="Falar com Suporte Humano"
              variant="whatsapp"
            />
            <WhatsAppButton
              keyword="Teste Grátis FAQ IPTV Fire TV Stick"
              label="Solicitar Teste Grátis"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
