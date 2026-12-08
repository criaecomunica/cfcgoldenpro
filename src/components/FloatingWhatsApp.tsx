import { buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Olá, equipe CFC Golden Pro! Estou no site e gostaria de tirar uma dúvida sobre a CNH em Itajaí.",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a CFC Golden Pro pelo WhatsApp"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex min-h-[46px] items-center gap-2 rounded-full border border-[#E87A24]/70 bg-[#111111]/95 px-4 py-2.5 text-white shadow-2xl shadow-black/45 backdrop-blur-sm transition-all hover:bg-[#E87A24] hover:text-[#111111] hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] sm:right-6 sm:bottom-6 sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#E87A24] transition-colors group-hover:text-[#111111] sm:h-6 sm:w-6" />
      <span className="text-[11px] font-bold tracking-wider uppercase sm:text-xs">
        WhatsApp
      </span>
    </a>
  );
}
