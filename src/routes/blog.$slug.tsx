import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Artigo não encontrado — ${SITE_NAME}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — ${SITE_NAME}`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            inLanguage: "pt-BR",
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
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
              {
                "@type": "ListItem",
                position: 3,
                name: loaderData.title,
                item: `${SITE_URL}${path}`,
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-[#F4F3FA]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#A4A0BA]">
        Continue explorando os guias e tutoriais de IPTV Fire TV Stick.
      </p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#FF5A1F] hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="py-10 sm:py-14">
      <div className="container-page">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page pt-8">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-[#181624] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F3FA] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A4A0BA] sm:text-lg">
            {post.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#A4A0BA]">
            <span className="font-medium text-[#F4F3FA]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#8B5CF6]" aria-hidden="true" />
              {post.readTime} de leitura
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-9">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-violet-500/25 bg-[#181624] aspect-[16/9]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-12">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-[#D6D2EA] sm:text-lg">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#231538] via-[#181624] to-[#2B1516] p-8 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A4C]">
            Ativação via Downloader em 2 minutos
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            Quer testar agora no seu Fire TV Stick?
          </h2>
          <p className="mt-2.5 text-sm text-[#D6D2EA] sm:text-base">
            Receba o código do player leve e seu teste grátis completo pelo WhatsApp, sem cartão.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste IPTV Fire TV Stick via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura IPTV Fire TV Stick via ${post.slug}`}
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            Perguntas frequentes sobre este guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-[#F4F3FA] sm:text-3xl">
            Continue lendo sobre Fire TV Stick
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-violet-500/22 bg-[#181624] transition-all hover:-translate-y-1 hover:border-[#FF5A1F]/45"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0E0D14]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[11px] font-semibold uppercase text-[#FF5A1F]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#F4F3FA] group-hover:text-[#FF5A1F] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
