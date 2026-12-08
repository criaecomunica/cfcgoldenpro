import { ArrowUpRight, Bike, Bus, CarFront, Layers, Sparkles } from "lucide-react";
import { licenseSection, type LicenseOption } from "../data/landingContent";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

const cardIcons: Record<string, typeof CarFront> = {
  "primeira-habilitacao": Sparkles,
  "categoria-a": Bike,
  "categoria-b": CarFront,
};

function LicenseCard({ card, index }: { card: LicenseOption; index: number }) {
  const Icon = cardIcons[card.id] ?? CarFront;
  const isFeatured = Boolean(card.featured);

  return (
    <article
      style={{ transitionDelay: `${index * 70}ms` }}
      className={`reveal-item group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-7 lg:p-8 ${
        isFeatured
          ? "border-[#E87A24]/60 bg-[#111111] text-white shadow-xl shadow-black/10"
          : "border-black/10 bg-[#F4F4F4]/65 text-[#111111] hover:border-[#E87A24]/60 hover:bg-white hover:shadow-xl hover:shadow-black/5"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors sm:h-12 sm:w-12 ${
              isFeatured
                ? "bg-[#E87A24]/15 text-[#E87A24]"
                : "bg-white text-[#111111] border border-black/10 group-hover:border-[#E87A24]/50 group-hover:text-[#B8510B]"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span
            className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
              isFeatured ? "text-[#E87A24]" : "text-[#292929]/60"
            }`}
          >
            {card.tag}
          </span>
        </div>

        <h3
          className={`mt-4 font-display text-lg font-bold tracking-tight sm:mt-6 sm:text-xl ${
            isFeatured ? "text-white" : "text-[#111111]"
          }`}
        >
          {card.title}
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed sm:mt-3 sm:text-base ${
            isFeatured ? "text-white/75" : "text-[#292929]/80"
          }`}
        >
          {card.description}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-current/10 sm:mt-8 sm:pt-6">
        <a
          href={buildWhatsAppUrl(card.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-xs font-bold tracking-[0.08em] uppercase transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] sm:px-5 sm:tracking-[0.1em] ${
            isFeatured
              ? "bg-[#E87A24] text-[#111111] hover:bg-[#F59B4E]"
              : "bg-[#111111] text-white hover:bg-[#E87A24] hover:text-[#111111]"
          }`}
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>{card.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </a>
      </div>
    </article>
  );
}

export function LicenseOptionsSection() {
  const categoryD = licenseSection.categoryDOption;
  const combo = licenseSection.comboOption;

  return (
    <section
      id="habilitacoes"
      className="bg-white py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal-item max-w-2xl">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#B8510B] uppercase">
            {licenseSection.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#111111] sm:mt-3 sm:text-4xl">
            {licenseSection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#292929]/80 sm:mt-4 sm:text-lg">
            {licenseSection.subtitle}
          </p>
        </div>

        {/* 3 Main Initial & Core License Cards */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {licenseSection.cards.map((card, idx) => (
            <LicenseCard key={card.id} card={card} index={idx} />
          ))}
        </div>

        {/* Mudança para Categoria D */}
        <div className="reveal-item mt-4 rounded-2xl border border-black/10 bg-[#F4F4F4]/65 p-5 text-[#111111] transition-all duration-300 hover:border-[#E87A24]/60 hover:bg-white hover:shadow-xl hover:shadow-black/5 sm:mt-6 sm:p-8 lg:p-9">
          <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-[#111111] sm:h-12 sm:w-12">
                <Bus className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#B8510B] uppercase">
                  {categoryD.tag}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#111111] sm:text-2xl">
                  {categoryD.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#292929]/80 sm:mt-2 sm:text-base">
                  {categoryD.description}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={buildWhatsAppUrl(categoryD.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#111111] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase transition-all hover:bg-[#E87A24] hover:text-[#111111] hover:-translate-y-0.5 active:scale-[0.98] sm:px-7 sm:tracking-[0.12em] lg:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{categoryD.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Highlighted Combo Option: Categorias A + B */}
        <div className="reveal-item mt-4 rounded-2xl border border-[#E87A24]/45 bg-gradient-to-r from-[#111111] via-[#1C1C1C] to-[#292929] p-5 text-white shadow-lg sm:mt-6 sm:p-8 lg:p-9">
          <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E87A24]/40 bg-[#E87A24]/10 text-[#E87A24] sm:h-12 sm:w-12">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#E87A24] uppercase">
                    {combo.tag}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-2xl">
                  {combo.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-2 sm:text-base">
                  {combo.description}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={buildWhatsAppUrl(combo.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-[#111111] uppercase transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 active:scale-[0.98] sm:px-7 sm:tracking-[0.12em] lg:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{combo.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
