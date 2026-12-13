import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70dvh] items-center justify-center bg-background px-4">
      <div className="hw-card max-w-md rounded-2xl p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
          Erro 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F4F3FA]">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm text-[#A4A0BA]">
          O endereço solicitado não existe. Volte para a página inicial do IPTV Fire TV Stick.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#EA4314] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70dvh] items-center justify-center bg-background px-4">
      <div className="hw-card max-w-md rounded-2xl p-8 text-center">
        <h1 className="font-display text-2xl font-bold text-[#F4F3FA]">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-[#A4A0BA]">
          Ocorreu uma instabilidade temporária. Tente recarregar ou voltar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-xl bg-[#FF5A1F] px-4 py-2 text-sm font-semibold text-white hover:brightness-110 cursor-pointer"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-xl border border-violet-500/30 bg-[#221F33] px-4 py-2 text-sm font-semibold text-[#F4F3FA] hover:border-[#FF5A1F]/50"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "IPTV Fire TV Stick — 35.000+ Canais em 4K HDR via Downloader",
  description:
    "IPTV Fire TV Stick em 4K HDR sem travamentos: instalação em 2 minutos pelo Downloader, 35.000+ canais, filmes, séries e esportes com suporte passo a passo no WhatsApp.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: SITE_NAME,
    description:
      "Serviço de IPTV otimizado para Amazon Fire TV Stick Lite, HD, 4K, 4K Max e Fire TV Cube com instalação via Downloader.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0E0D14" },
      { name: "author", content: SITE_NAME },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "IPTV Fire TV Stick — Blog e Tutoriais",
        href: "/rss.xml",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
