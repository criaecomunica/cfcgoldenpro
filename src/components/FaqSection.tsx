import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqSection } from "../data/landingContent";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#F4F4F4] py-14 sm:py-20 lg:py-28 border-t border-black/5"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item text-center">
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#B8510B] uppercase">
            {faqSection.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#111111] sm:mt-3 sm:text-4xl">
            {faqSection.title}
          </h2>
        </div>

        <div className="mt-8 space-y-3 sm:mt-12 sm:space-y-3.5">
          {faqSection.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                style={{ transitionDelay: `${idx * 45}ms` }}
                className="reveal-item"
              >
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#E87A24]/65 bg-white shadow-md shadow-black/5"
                      : "border-black/10 bg-white hover:border-black/20"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E87A24] sm:gap-4 sm:px-7 sm:py-5"
                    >
                      <span className="font-display text-[15px] font-bold leading-snug text-[#111111] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-[#E87A24] bg-[#E87A24] text-[#111111]"
                            : "border-black/15 bg-[#F4F4F4] text-[#111111]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-4 pb-5 sm:px-7 sm:pb-6"
                  >
                    <p className="border-t border-black/10 pt-3.5 text-sm leading-relaxed text-[#292929]/85 sm:pt-4 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
