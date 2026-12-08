interface BrandLogoProps {
  size?: "nav" | "footer";
  className?: string;
}

export function BrandLogo({
  size = "nav",
  className = "",
}: BrandLogoProps) {
  const heightClass =
    size === "footer" ? "h-16 sm:h-[72px]" : "h-12 sm:h-14";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/images/logo-golden-pro.png"
        alt="CFC Golden Pro — Centro de Formação de Condutores"
        className={`${heightClass} w-auto object-contain select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]`}
      />
    </span>
  );
}
