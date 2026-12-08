import { Info } from "lucide-react";
import { processSection } from "../data/landingContent";

export function ProcessSection() {
  return (
    <section
      id="processo"
      className="bg-[#111111] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#E87A24] uppercase">
              {processSection.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {processSection.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            Entenda como acompanhamos você desde o primeiro atendimento até a
            conclusão das etapas aplicáveis à sua categoria.
          </p>
        </div>

        {/* Visual Timeline */}
        <div className="relative mt-14">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-6 right-6 h-px bg-gradient-to-r from-[#E87A24]/70 via-[#E87A24]/30 to-[#E87A24]/70"
          />

          <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
            {processSection.steps.map((item, idx) => (
              <li
                key={item.step}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="reveal-item relative flex gap-4 lg:flex-col lg:gap-5"
              >
                {/* Step Number Marker */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E87A24]/50 bg-[#1B1B1B] font-display text-base font-extrabold tracking-wider text-[#E87A24] shadow-md shadow-black/40">
                  {item.step}
                </div>

                <div className="flex-1 rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 transition-colors hover:border-[#E87A24]/45 lg:p-6">
                  <h3 className="font-display text-sm font-bold tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Legal & Individual Variation Disclaimer */}
        <div className="reveal-item mt-10 flex items-start gap-3 rounded-xl border border-[#E87A24]/30 bg-[#1A1A1A] px-5 py-4 text-xs leading-relaxed text-white/75 sm:items-center sm:text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A24] sm:mt-0"
            aria-hidden="true"
          />
          <p>{processSection.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
