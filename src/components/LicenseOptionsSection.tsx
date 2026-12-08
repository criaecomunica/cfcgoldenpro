import { ArrowUpRight, Bike, Bus, CarFront, Layers, Sparkles, Truck } from "lucide-react";
import { licenseSection, type LicenseOption } from "../data/landingContent";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

const cardIcons: Record<string, typeof CarFront> = {
  "primeira-habilitacao": Sparkles,
  "categoria-a": Bike,
  "categoria-b": CarFront,
  "categoria-c": Truck,
  "categoria-d": Bus,
};

function LicenseCard({ card, index }: { card: LicenseOption; index: number }) {
  const Icon = cardIcons[card.id] ?? CarFront;
  const isFeatured = Boolean(card.featured);

  return (
    <article
      style={{ transitionDelay: `${index * 70}ms` }}
      className={`reveal-item group flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
        isFeatured
          ? "border-[#E87A24]/60 bg-[#111111] text-white shadow-xl shadow-black/10"
          : "border-black/10 bg-[#F4F4F4]/65 text-[#111111] hover:border-[#E87A24]/60 hover:bg-white hover:shadow-xl hover:shadow-black/5"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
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
          className={`mt-6 font-display text-xl font-bold tracking-tight ${
            isFeatured ? "text-white" : "text-[#111111]"
          }`}
        >
          {card.title}
        </h3>

        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            isFeatured ? "text-white/75" : "text-[#292929]/80"
          }`}
        >
          {card.description}
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-current/10">
        <a
          href={buildWhatsAppUrl(card.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-xs font-bold tracking-[0.1em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] ${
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
  const combo = licenseSection.comboOption;

  return (
    <section
      id="habilitacoes"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal-item max-w-2xl">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#B8510B] uppercase">
            {licenseSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
            {licenseSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292929]/80 sm:text-lg">
            {licenseSection.subtitle}
          </p>
        </div>

        {/* 3 Main Initial & Core License Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {licenseSection.cards.map((card, idx) => (
            <LicenseCard key={card.id} card={card} index={idx} />
          ))}
        </div>

        {/* 2 Professional / Category Upgrade Cards (Categoria C & Mudança para Categoria D) */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {licenseSection.professionalCards.map((card, idx) => (
            <LicenseCard key={card.id} card={card} index={idx} />
          ))}
        </div>

        {/* Highlighted Combo Option: Categorias A + B */}
        <div className="reveal-item mt-6 rounded-2xl border border-[#E87A24]/45 bg-gradient-to-r from-[#111111] via-[#1C1C1C] to-[#292929] p-7 text-white shadow-lg sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E87A24]/40 bg-[#E87A24]/10 text-[#E87A24]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#E87A24] uppercase">
                    {combo.tag}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  {combo.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {combo.description}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={buildWhatsAppUrl(combo.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-7 py-3.5 text-xs font-bold tracking-[0.12em] text-[#111111] uppercase transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 lg:w-auto"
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
