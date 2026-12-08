/**
 * CONFIGURAÇÃO CENTRAL DA MARCA (CFC GOLDEN PRO)
 */
export const siteConfig = {
  brandName: "CFC Golden Pro",
  city: "Itajaí",
  state: "Santa Catarina",
  stateAbbr: "SC",

  /** Número oficial de WhatsApp da unidade (DDI 55 + DDD 47 + número) */
  whatsappNumberDigits: "554732281310",
  isWhatsappProvisional: false,

  contact: {
    phoneDisplay: "(47) 3228-1310",
    whatsappDisplay: "(47) 3228-1310",
    addressDisplay: "Av. Osvaldo Reis, 839 - Fazenda, Itajaí - SC, 88306-003",
    googleMapsUrl: "https://share.google/lKsvCL4ZDC5aEqm95",
    instagramHandle: "@cfcgoldenpro",
    instagramUrl: "https://www.instagram.com/cfcgoldenpro/",
    businessHours: "Seg a Sex: 08:00–19:00 | Sáb: 09:00–12:00",
    emailDisplay: "[INSERIR E-MAIL OFICIAL]",
    cnpjDisplay: "[INSERIR CNPJ OFICIAL]",
  },
};

/**
 * Gera link oficial do WhatsApp com mensagem pré-preenchida e codificada.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = siteConfig.whatsappNumberDigits.replace(/\D/g, "");
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encodedText}`;
}
