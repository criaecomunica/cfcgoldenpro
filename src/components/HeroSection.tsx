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
      className="relative overflow-hidden bg-[#111111] pt-22 pb-12 text-white sm:min-h-[92vh] sm:pt-28 sm:pb-20 lg:flex lg:min-h-screen lg:items-center lg:py-24"
    >
      {/* Background Automotive Photography (Right-weighted editorial composition) */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={heroImageSrc}
            alt="Condutor ao volante em automóvel moderno com iluminação automotiva sofisticada — CFC Golden Pro Itajaí"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[65%_center] sm:object-center lg:object-right opacity-50 sm:opacity-60 lg:opacity-75"
            fetchPriority="high"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_40%,rgba(232,122,36,0.18),rgba(41,41,41,0.45)_45%,#111111_80%)]" />
        )}

        {/* Editorial Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/88 to-[#111111]/45 lg:via-[#111111]/78 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/25 to-[#111111]/65" />
      </div>

      {/* Subtle architectural accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E87A24]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Value Proposition & Conversion CTAs */}
          <div className="lg:col-span-7 xl:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E87A24]/35 bg-[#111111]/75 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E87A24]" />
              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#F59B4E] uppercase sm:text-xs sm:tracking-[0.18em]">
                {heroContent.eyebrow}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[1.875rem] font-extrabold leading-[1.12] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-[3.35rem]">
              {heroContent.headline}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
              {heroContent.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-6 py-3.5 text-center text-xs font-bold tracking-[0.1em] text-[#111111] uppercase shadow-lg shadow-[#E87A24]/20 transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[54px] sm:px-7 sm:py-4 sm:text-sm sm:tracking-[0.12em]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{heroContent.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-center text-xs font-semibold tracking-[0.1em] text-white uppercase backdrop-blur-sm transition-all hover:border-[#E87A24] hover:bg-white/10 hover:text-[#F59B4E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] sm:min-h-[54px] sm:py-4 sm:text-sm sm:tracking-[0.12em]"
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>

            {/* Subtle Reinforcing Visual Elements */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:mt-10 sm:grid-cols-3 sm:gap-4 sm:pt-7">
              {heroContent.highlights.map((label, index) => {
                const Icon = highlightIcons[index % highlightIcons.length];
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111111]/60 px-3.5 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3"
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
          <div
            aria-hidden="true"
            className="hidden lg:col-span-5 lg:block xl:col-span-6"
          />
        </div>
      </div>
    </section>
  );
}
