import { useState } from "react";
import { ArrowUpRight, Clock, Instagram, MapPin } from "lucide-react";
import {
  conversionCtaSection,
  whatsappQuickTopics,
  type WhatsAppQuickTopic,
} from "../data/landingContent";
import { buildWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ConversionSection() {
  const [selectedTopic, setSelectedTopic] = useState<WhatsAppQuickTopic>(
    "Primeira habilitação",
  );

  const primaryCtaHref = buildWhatsAppUrl(
    conversionCtaSection.primaryCta.whatsappMessage,
  );
  const secondaryCtaHref = buildWhatsAppUrl(
    conversionCtaSection.secondaryCta.whatsappMessage,
  );

  const customWhatsAppHref = buildWhatsAppUrl(
    `Olá, equipe CFC Golden Pro! Tenho interesse em "${selectedTopic}" e gostaria de receber informações sobre matrícula e próximos passos em Itajaí.`,
  );

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#111111] py-14 text-white sm:py-20 lg:py-28"
    >
      {/* Ambient Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[#E87A24]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[360px] w-[360px] rounded-full bg-[#E87A24]/8 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Section 7 Dark Conversion CTA */}
          <div className="reveal-item lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#E87A24] uppercase">
              {conversionCtaSection.eyebrow}
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
              {conversionCtaSection.headline}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              {conversionCtaSection.text}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href={primaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-[#111111] uppercase transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-[54px] sm:px-7 sm:py-4 sm:text-sm sm:tracking-[0.12em]"
              >
                <span>{conversionCtaSection.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={secondaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-all hover:border-[#E87A24] hover:text-[#F59B4E] active:scale-[0.98] sm:min-h-[54px] sm:py-4 sm:text-sm sm:tracking-[0.12em]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E87A24]" />
                <span>{conversionCtaSection.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct WhatsApp Conversion Card */}
          <div className="reveal-item lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-white p-5 text-[#111111] shadow-2xl shadow-black/40 sm:p-8 lg:p-9">
              <span className="text-xs font-bold tracking-[0.18em] text-[#B8510B] uppercase">
                Atendimento imediato • Itajaí, SC
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#111111] sm:text-[1.65rem]">
                Fale direto pelo WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#292929]/80 sm:mt-2.5 sm:text-base">
                Selecione o assunto do seu interesse e inicie a conversa com
                nossa equipe já com a mensagem pronta.
              </p>

              {/* Quick Topic Pills */}
              <div className="mt-5 sm:mt-6">
                <p className="text-xs font-semibold tracking-wider text-[#292929]/70 uppercase">
                  Qual habilitação você procura?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
                  {whatsappQuickTopics.map((topic) => {
                    const isSelected = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        aria-pressed={isSelected}
                        className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.97] sm:text-[13px] ${
                          isSelected
                            ? "border-[#E87A24] bg-[#E87A24]/15 text-[#B8510B]"
                            : "border-black/10 bg-[#F4F4F4] text-[#292929] hover:border-black/25"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary WhatsApp Action Button */}
              <a
                href={customWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#111111] px-5 py-4 text-center text-xs font-bold tracking-[0.1em] text-white uppercase shadow-lg transition-all hover:bg-[#E87A24] hover:text-[#111111] active:scale-[0.98] sm:mt-7 sm:min-h-[56px] sm:px-6 sm:text-sm sm:tracking-[0.12em]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>INICIAR CONVERSA NO WHATSAPP</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              {/* Direct Official Links (Google Maps & Instagram) */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-black/10 pt-5 text-xs text-[#292929]/80 sm:mt-6 sm:grid-cols-2 sm:gap-3">
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-black/10 bg-[#F4F4F4]/70 px-3.5 py-2.5 font-medium text-[#111111] transition-colors hover:border-[#E87A24]"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#B8510B]"
                    aria-hidden="true"
                  />
                  <span>Ver localização no Google</span>
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-black/10 bg-[#F4F4F4]/70 px-3.5 py-2.5 font-medium text-[#111111] transition-colors hover:border-[#E87A24]"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-[#B8510B]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.instagramHandle}</span>
                </a>
              </div>

              <p className="mt-3.5 flex items-center gap-2 text-xs text-[#292929]/75">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#B8510B]"
                  aria-hidden="true"
                />
                <span>
                  Atendimento: {siteConfig.contact.businessHours} (Dom: Fechado)
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
