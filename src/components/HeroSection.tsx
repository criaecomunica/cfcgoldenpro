import { useState } from "react";
import { ArrowUpRight, Compass, ShieldCheck, Car } from "lucide-react";
import { heroContent } from "../data/landingContent";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface HeroSectionProps {
  heroImageSrc?: string;
}

const highlightIcons = [Car, ShieldCheck, Compass];

export function HeroSection({
  heroImageSrc = "/images/hero-driver.jpg",
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const primaryHref = buildWhatsAppUrl(heroContent.primaryCta.whatsappMessage);
  const secondaryHref = buildWhatsAppUrl(
    heroContent.secondaryCta.whatsappMessage,
  );

  return (
    <section
      id="topo"
      className="relative min-h-[92vh] overflow-hidden bg-[#111111] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:flex lg:min-h-screen lg:items-center lg:py-24"
    >
      {/* Background Automotive Photography (Right-weighted editorial composition) */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={heroImageSrc}
            alt="Condutor ao volante em automóvel moderno com iluminação automotiva sofisticada — CFC Golden Pro Itajaí"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center lg:object-right opacity-55 lg:opacity-75"
            fetchPriority="high"
          />
        ) : (
          /* Fallback sofisticado caso nenhuma fotografia seja carregada */
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_40%,rgba(232,122,36,0.18),rgba(41,41,41,0.45)_45%,#111111_80%)]" />
        )}

        {/* Editorial Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/88 to-[#111111]/35 lg:via-[#111111]/78 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/60" />
      </div>

      {/* Subtle architectural gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E87A24]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Value Proposition & Conversion CTAs */}
          <div className="lg:col-span-7 xl:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E87A24]/35 bg-[#111111]/70 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E87A24]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#F59B4E] uppercase sm:text-xs">
                {heroContent.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {heroContent.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {heroContent.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-7 py-4 text-center text-xs font-bold tracking-[0.12em] text-[#111111] uppercase shadow-lg shadow-[#E87A24]/20 transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{heroContent.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/5 px-6 py-4 text-center text-xs font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm transition-all hover:border-[#E87A24] hover:bg-white/10 hover:text-[#F59B4E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] sm:text-sm"
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>

            {/* Subtle Reinforcing Visual Elements (No invented numbers/certifications) */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-4">
              {heroContent.highlights.map((label, index) => {
                const Icon = highlightIcons[index % highlightIcons.length];
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111111]/55 px-4 py-3 backdrop-blur-sm"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E87A24]/15 text-[#E87A24]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium leading-snug text-white/90 sm:text-[13px]">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual framing space on desktop so automotive photo breathes */}
          <div className="hidden lg:col-span-5 lg:flex lg:justify-end xl:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-[#111111]/70 p-5 backdrop-blur-md max-w-xs">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#E87A24] uppercase">
                  Atendimento Itajaí
                </span>
                <span className="h-2 w-2 rounded-full bg-[#E87A24]" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Tire dúvidas sobre primeira habilitação, categorias A, B, C,
                mudança para D ou inclusão diretamente pelo WhatsApp.
              </p>
              <a
                href="#contato"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#E87A24] uppercase transition-colors hover:text-[#F59B4E]"
              >
                Solicitar informações
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
