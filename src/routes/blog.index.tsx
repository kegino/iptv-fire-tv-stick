import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Fire TV Stick — Tutoriais Downloader, Fire OS e 4K";
const DESCRIPTION =
  "Guias completos para Amazon Fire TV Stick: instalação via Downloader, Opções de Desenvolvedor, melhores players leves, comparativo Lite vs 4K Max e limpeza de cache.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Artigos ${SITE_NAME}`,
          url: `${SITE_URL}/blog`,
          itemListElement: POSTS.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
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
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pt-8 pb-16 sm:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Blog & Tutoriais Fire OS"
          title={
            <>
              Guias práticos para{" "}
              <span className="flame-gradient-text">IPTV no Fire TV Stick</span>
            </>
          }
          description="Tutoriais atualizados para 2026 sobre Downloader, Fontes Desconhecidas, players leves, comparativo de hardware e otimização de memória no Amazon Fire Stick."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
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
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF5A1F]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#F4F3FA] group-hover:text-[#FF5A1F] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 line-clamp-3 text-sm text-[#A4A0BA]">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 border-t border-violet-500/15 pt-3.5 text-xs text-[#A4A0BA]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
