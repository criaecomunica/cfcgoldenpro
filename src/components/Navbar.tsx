import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationLinks, heroContent } from "../data/landingContent";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(heroContent.secondaryCta.whatsappMessage);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#111111]/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-[#111111]/90 via-[#111111]/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#topo"
          aria-label="CFC Golden Pro — Voltar ao topo"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] rounded-md"
        >
          <BrandLogo size="nav" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-[#E87A24] focus:outline-none focus-visible:text-[#E87A24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#E87A24] px-5 py-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase transition-all hover:bg-[#F59B4E] hover:shadow-md hover:shadow-[#E87A24]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Quick WhatsApp + Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E87A24] px-3.5 py-2 text-[11px] font-bold tracking-wider text-[#111111] uppercase transition-transform active:scale-95"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E87A24]/60 hover:text-[#E87A24] active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#111111] px-4 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-[#E87A24] active:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-5 py-3.5 text-sm font-bold tracking-wider text-[#111111] uppercase transition-all hover:bg-[#F59B4E] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
