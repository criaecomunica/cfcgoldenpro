import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { navigationLinks } from "../data/landingContent";
import { buildWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FooterProps {
  onOpenPrivacyPolicy: () => void;
}

export function Footer({ onOpenPrivacyPolicy }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const footerWhatsappHref = buildWhatsAppUrl(
    "Olá, equipe CFC Golden Pro! Gostaria de obter informações sobre matrícula em Itajaí.",
  );

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <BrandLogo size="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Centro de Formação de Condutores em Itajaí, Santa Catarina.
              Orientação, acompanhamento profissional e foco na formação de bons
              condutores.
            </p>
          </div>

          {/* Commercial Details (Clearly Marked Provisional Fields) */}
          <div className="md:col-span-5">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-[#E87A24] uppercase">
              Unidade e Atendimento
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A24]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#E87A24]/50 underline-offset-4 transition-colors hover:text-[#E87A24]"
                >
                  {siteConfig.contact.addressDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#E87A24]"
                  aria-hidden="true"
                />
                <span>Telefone: {siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#E87A24]" />
                <a
                  href={footerWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#E87A24]"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram
                  className="h-4 w-4 shrink-0 text-[#E87A24]"
                  aria-hidden="true"
                />
                {siteConfig.contact.instagramUrl ? (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E87A24]"
                  >
                    {siteConfig.contact.instagramHandle}
                  </a>
                ) : (
                  <span>Instagram: {siteConfig.contact.instagramHandle}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A24]"
                  aria-hidden="true"
                />
                <span>Horário: {siteConfig.contact.businessHours}</span>
              </li>
            </ul>
          </div>

          {/* Navigation & Legal */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] text-[#E87A24] uppercase">
              Navegação
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm text-white/75">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#E87A24]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="inline-flex min-h-[36px] items-center text-left text-white/75 underline decoration-[#E87A24]/60 underline-offset-4 transition-colors hover:text-[#E87A24]"
                >
                  Política de Privacidade
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {currentYear} Criado por Cria e Comunica para{" "}
            {siteConfig.brandName} — {siteConfig.city}, {siteConfig.stateAbbr}.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
