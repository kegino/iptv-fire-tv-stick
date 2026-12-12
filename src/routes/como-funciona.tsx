import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Download, KeyRound, Settings, Tv } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Instalar IPTV no Fire TV Stick via Downloader — Passo a Passo";
const DESCRIPTION =
  "Aprenda como configurar IPTV no Amazon Fire TV Stick em 4 passos simples usando o aplicativo Downloader e Opções de Desenvolvedor. Suporte completo no WhatsApp.";

const STEPS = [
  {
    num: "01",
    icon: Download,
    title: "Baixe o aplicativo Downloader na Amazon Appstore",
    desc: "Na tela inicial do Fire TV Stick, vá na lupa de pesquisa, digite 'Downloader' (ícone laranja) e clique em Baixar. É gratuito e oficial da loja Amazon.",
  },
  {
    num: "02",
    icon: Settings,
    title: "Ative Opções de Desenvolvedor e Fontes Desconhecidas",
    desc: "Acesse Configurações > Meu Fire TV > Sobre, clique 7 vezes no nome do seu Fire Stick, volte uma tela, entre em Opções de Desenvolvedor e autorize o Downloader.",
  },
  {
    num: "03",
    icon: KeyRound,
    title: "Digite o código do player que enviamos no WhatsApp",
    desc: "Abra o Downloader, digite o código numérico curto que enviamos para o seu modelo (Lite, HD, 4K ou 4K Max) e clique em Go para instalar o aplicativo leve.",
  },
  {
    num: "04",
    icon: Tv,
    title: "Informe seu usuário e senha e assista em 4K HDR",
    desc: "Abra o player recém-instalado, insira os dados do seu teste grátis ou assinatura ativa e aproveite 35.000+ canais, filmes, séries e esportes sem travamentos.",
  },
];

const TIPS = [
  "Use sempre a fonte de tomada original da Amazon em vez da porta USB da TV para evitar quedas de energia.",
  "Conecte o Fire TV Stick na rede Wi-Fi 5 GHz (ou Wi-Fi 6/6E no 4K Max) para máxima estabilidade em 4K.",
  "Utilize o pequeno cabo extensor HDMI incluso na caixa para melhorar o alcance do sinal Wi-Fi atrás da TV.",
  "Após instalar o player pelo Downloader, clique em 'Delete' no arquivo APK para manter espaço livre no aparelho.",
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar IPTV no Fire TV Stick via Downloader",
          description: DESCRIPTION,
          totalTime: "PT2M",
          step: STEPS.map((s, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: s.title,
            text: s.desc,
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Guia Downloader Fire OS"
          title={
            <>
              Como configurar <span className="flame-gradient-text">IPTV no Fire TV Stick</span> em
              2 minutos
            </>
          }
          description="Todo o processo acontece pelo próprio controle remoto Alexa, sem computador e com nossa equipe acompanhando você no WhatsApp em tempo real."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {STEPS.map(({ num, icon: Icon, title, desc }) => (
            <article
              key={num}
              className="relative overflow-hidden rounded-2xl border border-violet-500/22 bg-[#181624] p-7"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#FF5A1F] to-[#8B5CF6]"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A1F] to-[#8B5CF6] font-display text-lg font-bold text-white">
                  {num}
                </span>
                <Icon className="size-5 text-[#A78BFA]" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#F4F3FA]">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A4A0BA]">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-violet-500/22 bg-[#181624] p-7 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A1F]">
              Checklist de Performance
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F3FA]">
              Boas práticas para rodar sem travamentos no Fire Stick
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-[#A4A0BA]">
              {TIPS.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-4.5 shrink-0 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col justify-between rounded-2xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#231538] via-[#181624] to-[#2B1516] p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                Suporte por Print
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F3FA]">
                Prefere que a gente guie cada clique?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D6D2EA]">
                Chame agora no WhatsApp informando qual é o modelo do seu Fire TV Stick. Enviamos o
                código do Downloader e seu teste grátis na hora.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppButton
                keyword="Instalação Downloader IPTV Fire TV Stick"
                label="Receber Código + Teste Grátis"
                variant="whatsapp"
                size="lg"
                className="w-full"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar Agora IPTV Fire TV Stick"
                label="Assinar Agora"
                variant="primary"
                className="w-full"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
