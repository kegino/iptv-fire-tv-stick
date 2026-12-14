import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { WhatsAppButton } from "./WhatsAppButton";

const NAV_LINKS = [
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Instalação" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet-500/15 bg-[#0E0D14]/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo.webp"
            alt="Logo IPTV Fire TV Stick"
            title="IPTV Fire TV Stick"
            width={36}
            height={36}
            decoding="async"
            className="size-9 rounded-lg border border-[#FF5A1F]/40 shadow-[0_0_20px_-6px_rgba(255,90,31,0.7)] transition-transform group-hover:scale-105 drop-shadow-sm"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[#F4F3FA]">
              IPTV <span className="text-[#FF5A1F]">Fire TV Stick</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A4A0BA]">
              Fire OS • 4K HDR
            </span>
          </div>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{
                className: "text-[#F4F3FA] bg-violet-500/15 border-violet-500/30",
              }}
              className="rounded-lg border border-transparent px-3 py-1.5 text-sm font-medium text-[#A4A0BA] transition-colors hover:bg-white/[0.04] hover:text-[#F4F3FA]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <WhatsAppButton
            keyword="Teste IPTV Fire TV Stick"
            label="Testar Grátis"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-violet-500/25 bg-[#181624] text-[#F4F3FA] lg:hidden cursor-pointer"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-violet-500/15 bg-[#0E0D14] px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#F4F3FA] hover:bg-[#181624]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contato"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#A4A0BA] hover:bg-[#181624] hover:text-[#F4F3FA]"
            >
              Contato
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <WhatsAppButton
              keyword="Teste IPTV Fire TV Stick"
              label="Fazer Teste Grátis"
              variant="primary"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
