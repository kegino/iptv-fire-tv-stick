import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="border-t border-violet-500/20 bg-[#0A0910]">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.webp"
                alt="Logo IPTV Fire TV Stick"
                title="IPTV Fire TV Stick"
                width={38}
                height={38}
                loading="lazy"
                decoding="async"
                className="size-9.5 rounded-lg border border-[#FF5A1F]/40"
              />
              <div>
                <p className="font-display text-base font-bold text-[#F4F3FA]">
                  IPTV <span className="text-[#FF5A1F]">Fire TV Stick</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#A4A0BA]">
                  Fire OS • 4K HDR • H265
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4A0BA]">
              Lista IPTV otimizada para Amazon Fire TV Stick Lite, HD, 4K, 4K Max e Fire TV Cube.
              Mais de 35.000 canais ao vivo, filmes e séries com instalação rápida pelo Downloader
              e suporte humano todos os dias.
            </p>
            <div className="mt-5">
              <WhatsAppButton
                keyword="Suporte IPTV Fire TV Stick"
                label="Atendimento no WhatsApp"
                variant="whatsapp"
                size="sm"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F3FA]">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4A0BA]">
              <li>
                <Link to="/planos" className="hover:text-[#FF5A1F] transition-colors">
                  Planos IPTV Fire TV Stick
                </Link>
              </li>
              <li>
                <Link to="/beneficios" className="hover:text-[#FF5A1F] transition-colors">
                  Benefícios no Fire OS
                </Link>
              </li>
              <li>
                <Link to="/como-funciona" className="hover:text-[#FF5A1F] transition-colors">
                  Como instalar via Downloader
                </Link>
              </li>
              <li>
                <Link to="/teste" className="hover:text-[#FF5A1F] transition-colors">
                  Solicitar Teste Grátis
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#FF5A1F] transition-colors">
                  Perguntas Frequentes
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#FF5A1F] transition-colors">
                  Blog e Tutoriais Fire Stick
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F3FA]">
              Compatibilidade Fire OS
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4A0BA]">
              <li>Fire TV Stick Lite (1ª e 2ª geração)</li>
              <li>Fire TV Stick HD com Controle Alexa</li>
              <li>Fire TV Stick 4K e 4K Max (Wi-Fi 6E)</li>
              <li>Amazon Fire TV Cube & Smart TVs Fire OS</li>
              <li>Protocolos M3U, HLS, MPEGTS, RTMP e MAG</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F3FA]">
              Institucional
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4A0BA]">
              <li>
                <Link to="/contato" className="hover:text-[#FF5A1F] transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-de-privacidade"
                  className="hover:text-[#FF5A1F] transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos-de-uso" className="hover:text-[#FF5A1F] transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-[#FF5A1F] transition-colors">
                  Feed RSS
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-[#FF5A1F] transition-colors">
                  Sitemap XML
                </a>
              </li>
            </ul>
            <p className="mt-5 font-mono text-xs text-[#A4A0BA]">WhatsApp: {WHATSAPP_DISPLAY}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-violet-500/15 pt-6 text-xs text-[#A4A0BA] sm:flex-row">
          <p>
            © {new Date().getFullYear()} IPTV Fire TV Stick. Todos os direitos reservados.
          </p>
          <p className="text-center sm:text-right">
            Amazon e Fire TV são marcas registradas de seus respectivos proprietários. Serviço
            independente de streaming compatível.
          </p>
        </div>
      </div>
    </footer>
  );
}
