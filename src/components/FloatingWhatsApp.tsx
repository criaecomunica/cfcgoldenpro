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
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-[#E87A24]/60 bg-[#111111] p-3.5 text-white shadow-2xl shadow-black/40 transition-all hover:bg-[#E87A24] hover:text-[#111111] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A24] sm:right-6 sm:bottom-6 sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0 text-[#E87A24] transition-colors group-hover:text-[#111111]" />
      <span className="hidden text-xs font-bold tracking-wider uppercase sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
