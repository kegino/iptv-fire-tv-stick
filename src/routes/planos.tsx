import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Tv2, Zap } from "lucide-react";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos IPTV Fire TV Stick — Preços a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos IPTV Fire TV Stick: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais, 4K HDR, filmes, séries e instalação via Downloader.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: `Planos ${SITE_NAME}`,
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `${SITE_NAME} ${p.name}`,
            price: p.numericPrice,
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Planos IPTV Fire TV Stick"
          title={
            <>
              Planos sem fidelidade para{" "}
              <span className="flame-gradient-text">qualquer Amazon Fire Stick</span>
            </>
          }
          description="O catálogo com 35.000+ canais, filmes, séries e esportes em 4K HDR é idêntico em todos os planos. Escolha o período ideal e garanta o maior desconto no plano anual."
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#C4B5FD]">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-[#181624] px-3.5 py-1.5">
            <Zap className="size-3.5 text-[#FF5A1F]" aria-hidden="true" />
            Ativação imediata após pagamento
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-[#181624] px-3.5 py-1.5">
            <Tv2 className="size-3.5 text-[#8B5CF6]" aria-hidden="true" />
            Fire Stick Lite, HD, 4K, 4K Max e Cube
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-[#181624] px-3.5 py-1.5">
            <ShieldCheck className="size-3.5 text-[#22C55E]" aria-hidden="true" />
            Suporte de instalação via Downloader incluso
          </span>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#1C162F] via-[#181624] to-[#241418] p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            Quer testar antes de escolher seu plano?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A4A0BA] sm:text-base">
            Liberamos um teste grátis completo direto no seu Fire TV Stick para você conferir a
            velocidade da troca de canais e a imagem em 4K antes de assinar.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Fire TV Stick"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              keyword="Dúvidas sobre Planos IPTV Fire TV Stick"
              label="Tirar Dúvida no WhatsApp"
              variant="secondary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
