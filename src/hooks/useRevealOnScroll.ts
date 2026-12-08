import { useEffect } from "react";

export function useRevealOnScroll(): void {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-item"),
    );
    if (elements.length === 0) return;

    const markRevealed = (el: HTMLElement) => {
      el.setAttribute("data-revealed", "true");
      el.classList.add("is-visible");
    };

    const revealAll = () => {
      elements.forEach(markRevealed);
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll();
      return;
    }

    const revealInOrAboveViewport = () => {
      const viewportBottom = window.innerHeight + 120;
      elements.forEach((el) => {
        if (el.getAttribute("data-revealed") === "true") return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom) {
          markRevealed(el);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let revealedAny = false;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target as HTMLElement);
            observer.unobserve(entry.target);
            revealedAny = true;
          }
        });
        if (revealedAny) {
          revealInOrAboveViewport();
        }
      },
      { threshold: 0, rootMargin: "160px 0px 120px 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // Garante revelação imediata em rolagem, redimensionamento ou navegação por âncora
    revealInOrAboveViewport();
    window.addEventListener("scroll", revealInOrAboveViewport, { passive: true });
    document.addEventListener("scroll", revealInOrAboveViewport, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", revealInOrAboveViewport, { passive: true });
    window.addEventListener("hashchange", revealInOrAboveViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealInOrAboveViewport);
      document.removeEventListener("scroll", revealInOrAboveViewport, true);
      window.removeEventListener("resize", revealInOrAboveViewport);
      window.removeEventListener("hashchange", revealInOrAboveViewport);
    };
  }, []);
}
