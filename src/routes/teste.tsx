import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Download, ShieldCheck, Zap } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Fire TV Stick — Receba o Código Downloader Agora";
const DESCRIPTION =
  "Solicite seu teste grátis de IPTV no Amazon Fire TV Stick sem cartão. Receba o código do Downloader no WhatsApp e teste 35.000+ canais, filmes e futebol em 4K HDR.";

const INCLUDES = [
  "Código numérico curto do player leve via Downloader",
  "Acesso liberado em menos de 2 minutos pelo WhatsApp",
  "Mais de 35.000 canais ao vivo em 4K HDR, Full HD, HD e SD",
  "Catálogo completo de filmes e séries dublados e legendados",
  "Futebol, campeonatos ao vivo, esportes e pay-per-view",
  "Suporte humano passo a passo por print no Fire OS",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Teste Grátis Fire OS"
              title={
                <>
                  Teste o <span className="flame-gradient-text">IPTV Fire TV Stick</span> direto na
                  sua TV sem pagar nada
                </>
              }
              description="Valide a velocidade de troca de canais, a nitidez em 4K HDR e a estabilidade nos horários de pico antes de assinar qualquer plano. Sem cartão de crédito e sem compromisso."
              center={false}
            />

            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#A4A0BA] sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#FF5A1F]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Fire TV Stick"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Fire TV Stick"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#231538] via-[#181624] to-[#261418] p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-[#0E0D14]/80 px-3 py-1 font-mono text-xs font-semibold text-[#C4B5FD]">
                <Zap className="size-3.5 text-[#FF5A1F]" aria-hidden="true" />
                LIBERAÇÃO IMEDIATA
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
                3 passos para começar seu teste no Fire Stick
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-[#D6D2EA]">
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#FF5A1F] font-mono text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para
                    abrir o WhatsApp já com a mensagem pronta.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#8B5CF6] font-mono text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Informe se seu aparelho é Fire Stick Lite, HD, 4K ou 4K Max e receba o código
                    do aplicativo Downloader.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#22C55E] font-mono text-xs font-bold text-[#071A0E]">
                    3
                  </span>
                  <span>
                    Digite usuário e senha no player e teste 35.000+ canais, filmes e esportes em
                    4K na mesma hora.
                  </span>
                </li>
              </ol>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-violet-500/20 pt-5 text-xs text-[#A4A0BA]">
                <div className="flex items-center gap-2">
                  <Download className="size-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>Downloader incluso</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#22C55E]" aria-hidden="true" />
                  <span>Zero cadastro de cartão</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
