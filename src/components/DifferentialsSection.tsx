import { Award, Compass, MessageCircle, ShieldCheck } from "lucide-react";
import {
  differentialsSection,
  type DifferentialItem,
} from "../data/landingContent";

const iconMap: Record<DifferentialItem["iconName"], typeof Compass> = {
  compass: Compass,
  "shield-check": ShieldCheck,
  "message-circle": MessageCircle,
  award: Award,
};

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="bg-[#F4F4F4] py-14 sm:py-20 lg:py-28 border-y border-black/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-3xl">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#B8510B] uppercase">
            {differentialsSection.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#111111] sm:mt-3 sm:text-4xl">
            {differentialsSection.title}
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {differentialsSection.items.map((item, idx) => {
            const Icon = iconMap[item.iconName];

            return (
              <article
                key={item.id}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="reveal-item group relative flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E87A24]/60 hover:shadow-xl hover:shadow-black/5 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111111] text-[#E87A24] transition-colors group-hover:bg-[#E87A24] group-hover:text-[#111111] sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-bold tracking-widest text-[#E87A24]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[15px] font-bold tracking-tight text-[#111111] sm:mt-6 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#292929]/80 sm:mt-3">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-4 h-0.5 w-10 bg-[#E87A24]/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#E87A24] sm:mt-6"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
