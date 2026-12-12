import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = `Política de Privacidade — ${SITE_NAME}`;
const DESCRIPTION = `Leia a Política de Privacidade do ${SITE_NAME}: como tratamos dados de contato, navegação, segurança e conformidade com a LGPD.`;

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PrivacidadePage,
});

function PrivacidadePage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>

      <article className="container-page pt-8 pb-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-violet-500/22 bg-[#181624] p-7 sm:p-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A1F]">
            Transparência & LGPD
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F3FA] sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-2 text-sm text-[#A4A0BA]">Última atualização: abril de 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D6D2EA] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                1. Coleta de informações
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                O site {SITE_NAME} ({SITE_URL}) coleta apenas informações estritamente necessárias
                para atendimento e prestação do serviço de suporte solicitado voluntariamente pelo
                visitante via WhatsApp ou página oficial de assinatura, como nome, modelo do Fire TV
                Stick e informações técnicas de conexão para configuração do player.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                2. Uso dos dados
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                As informações compartilhadas durante o atendimento são utilizadas exclusivamente
                para liberar testes gratuitos, enviar instruções de instalação via Downloader, ativar
                ou renovar assinaturas e oferecer suporte técnico. Não vendemos, alugamos ou
                compartilhamos seus dados pessoais com terceiros para fins de spam.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                3. Cookies e métricas de acesso
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                Podemos utilizar cookies técnicos e ferramentas agregadas de análise de tráfego para
                melhorar o carregamento das páginas, corrigir erros e entender quais tutoriais de
                Fire OS são mais úteis aos leitores. Você pode gerenciar ou desativar cookies nas
                configurações do seu navegador a qualquer momento.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F4F3FA]">
                4. Segurança e direitos do titular (LGPD)
              </h2>
              <p className="mt-2 text-[#A4A0BA]">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode
                solicitar a confirmação, correção ou exclusão de seus dados de atendimento a qualquer
                momento entrando em contato pelo nosso canal oficial de WhatsApp listado na página de
                Contato.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
