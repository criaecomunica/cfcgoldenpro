import { useEffect } from "react";
import { X } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({
  isOpen,
  onClose,
}: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E87A24]/30 bg-white p-6 text-[#111111] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#B8510B] uppercase">
              LGPD • Lei nº 13.709/2018
            </span>
            <h2
              id="privacy-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#111111] sm:text-2xl"
            >
              Política de Privacidade — {siteConfig.brandName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Política de Privacidade"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 text-[#111111] transition-colors hover:bg-[#F4F4F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#292929]/85">
          <p>
            A <strong>{siteConfig.brandName}</strong>, localizada em{" "}
            {siteConfig.city}, {siteConfig.state}, valoriza a privacidade e a
            proteção dos dados pessoais dos visitantes e candidatos à
            habilitação, em conformidade com a Lei Geral de Proteção de Dados
            Pessoais (LGPD — Lei nº 13.709/2018).
          </p>

          <div>
            <h3 className="font-display text-sm font-bold text-[#111111]">
              1. Dados coletados
            </h3>
            <p className="mt-1">
              Ao preencher o formulário desta página ou entrar em contato pelo
              WhatsApp, podemos coletar seu nome, telefone/WhatsApp e a
              categoria de habilitação de seu interesse.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#111111]">
              2. Finalidade do tratamento
            </h3>
            <p className="mt-1">
              Os dados informados são utilizados exclusivamente para responder às
              suas dúvidas, apresentar informações sobre matrícula, categorias
              e orientações sobre o processo de habilitação junto à nossa equipe
              de atendimento.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#111111]">
              3. Compartilhamento e segurança
            </h3>
            <p className="mt-1">
              Seus dados não são vendidos ou cedidos a terceiros para fins
              publicitários externos, sendo tratados apenas pela equipe
              autorizada de atendimento e sistemas estritamente necessários para
              o contato solicitado.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#111111]">
              4. Direitos do titular
            </h3>
            <p className="mt-1">
              Você pode solicitar a confirmação, atualização ou exclusão dos
              seus dados a qualquer momento pelos nossos canais oficiais de
              atendimento ({siteConfig.contact.emailDisplay} /{" "}
              {siteConfig.contact.whatsappDisplay}).
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-black/10 pt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#111111] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#E87A24] hover:text-[#111111]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
