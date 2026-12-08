import { ArrowUpRight, Check, Gift } from "lucide-react";
import { giftCnhSection } from "../data/landingContent";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function GiftCnhSection() {
  const ctaHref = buildWhatsAppUrl(giftCnhSection.whatsappMessage);

  return (
    <section
      id="presentear"
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item relative overflow-hidden rounded-3xl border border-[#E87A24]/35 bg-[#111111] p-6 text-white shadow-2xl shadow-black/15 sm:p-10 lg:p-12">
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E87A24]/15 blur-[90px]"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E87A24]/35 bg-[#E87A24]/10 px-3.5 py-1.5">
                <Gift className="h-3.5 w-3.5 text-[#E87A24]" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#F59B4E] uppercase">
                  {giftCnhSection.eyebrow}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {giftCnhSection.title}
              </h2>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base">
                {giftCnhSection.description}
              </p>

              <ul className="mt-5 space-y-2.5 sm:mt-6">
                {giftCnhSection.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-white/85 sm:text-sm"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E87A24]/20 text-[#E87A24]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Action Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#1A1A1A] p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87A24]/15 text-[#E87A24]">
                    <Gift className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-white sm:text-base">
                      Presenteie com autonomia
                    </p>
                    <p className="text-xs text-white/65">
                      Consulte as opções pelo WhatsApp
                    </p>
                  </div>
                </div>

                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#E87A24] px-5 py-3.5 text-center text-xs font-bold tracking-[0.1em] text-[#111111] uppercase transition-all hover:bg-[#F59B4E] hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-6 sm:min-h-[54px] sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{giftCnhSection.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
