import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = `Termos de Uso — ${SITE_NAME}`;
const DESCRIPTION = `Termos e condições de uso dos serviços, planos, suporte técnico e tutoriais oferecidos pelo ${SITE_NAME}.`;

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pt-8 pb-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-violet-500/22 bg-[#181624] p-7 sm:p-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A1F]">
            Condições Gerais
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F3FA] sm:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-2 text-sm text-[#A4A0BA]">Última atualização: abril de 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D6D2EA] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                1. Aceitação dos termos
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                Ao navegar pelo site {SITE_NAME} ({SITE_URL}), solicitar testes gratuitos ou
                contratar qualquer plano de acesso, você concorda com estes Termos de Uso.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                2. Descrição do serviço e compatibilidade
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                Fornecemos acesso a listas de reprodução compatíveis com players de IPTV utilizados
                no Amazon Fire TV Stick (Lite, HD, 4K, 4K Max e Fire TV Cube) e demais dispositivos
                compatíveis com M3U, HLS, MPEGTS, RTMP e MAG. Não temos vínculo oficial com a Amazon
                Inc. — todas as marcas citadas pertencem aos seus respectivos titulares e são
                mencionadas apenas para fins de compatibilidade técnica.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                3. Requisitos de conexão e uso adequado
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                A qualidade da reprodução depende de conexão de internet estável do contratante
                (mínimo recomendado de 15 Mbps para HD/Full HD e 30 Mbps para 4K HDR). Cada plano
                padrão contempla uma conexão simultânea, sendo vedado o compartilhamento não
                autorizado de credenciais com terceiros.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                4. Planos, testes e renovação
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                Disponibilizamos teste gratuito antes da contratação para que o usuário avalie a
                estabilidade no seu próprio Fire TV Stick. Os planos (Mensal, Trimestral, Semestral
                e Anual) são pré-pagos e sem fidelidade automática; a renovação ocorre apenas quando
                solicitada pelo cliente.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
