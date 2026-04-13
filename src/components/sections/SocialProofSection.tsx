import { useRef } from "react";
import "./PainSection.css";
import "./SocialProofSection.css";

const DEFAULT_INSTAGRAM_EMBED =
  "https://www.instagram.com/p/C-05UTOuUA6/embed/captioned/";

const TESTIMONIALS = [
  {
    quote:
      "Acompanhamento sério e humano. Pela primeira vez entendi meu corpo e parei de culpar só a ‘falta de força de vontade’.",
    author: "Paciente do programa",
  },
  {
    quote:
      "O scanner mostrou o que a balança escondia. Em poucos meses já senti diferença na roupa e na disposição.",
    author: "Paciente do programa",
  },
  {
    quote:
      "Equipe alinhada: endócrino e nutri falando a mesma língua. Isso fez toda a diferença para eu manter o foco.",
    author: "Paciente do programa",
  },
] as const;

export function SocialProofSection() {
  const embedUrl = import.meta.env.VITE_INSTAGRAM_EMBED_URL?.trim() || DEFAULT_INSTAGRAM_EMBED;
  const scroller = useRef<HTMLDivElement>(null);

  function scrollByDir(dir: -1 | 1) {
    const el = scroller.current;
    if (!el) return;
    const w = el.clientWidth;
    el.scrollBy({ left: dir * w * 0.92, behavior: "smooth" });
  }

  return (
    <section id="provas" className="ta-section ta-section--alt" aria-labelledby="provas-title">
      <div className="ta-section__inner">
        <h2 id="provas-title" className="ta-section__title">
          Resultados reais, histórias como a sua
        </h2>
        <p className="ta-section__lead">
          Conteúdo e depoimentos do Instagram <strong>@taina.aci</strong> — mulheres e homens no programa.
        </p>

        <div className="ta-stat">
          <p className="ta-stat__number" aria-label="78 por cento">
            78%
          </p>
          <p className="ta-stat__text">mulheres transformadas no público atendido</p>
        </div>

        <div className="ta-embed">
          <iframe
            src={embedUrl}
            title="Publicação em destaque do Instagram @taina.aci"
            loading="lazy"
            allowFullScreen
          />
        </div>

        <h3 className="ta-section__title" style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>
          O que dizem nossos pacientes
        </h3>
        <div className="ta-carousel">
          <div ref={scroller} className="ta-carousel__viewport" tabIndex={0} role="region" aria-label="Carrossel de depoimentos">
            {TESTIMONIALS.map((t, i) => (
              <article key={i} className="ta-carousel__slide">
                <div className="ta-card" style={{ height: "100%" }}>
                  <blockquote className="ta-quote">
                    “{t.quote}”
                    <cite>— {t.author}</cite>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
          <div className="ta-carousel__controls">
            <button
              type="button"
              className="ta-carousel__btn"
              aria-label="Depoimento anterior"
              onClick={() => scrollByDir(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="ta-carousel__btn"
              aria-label="Próximo depoimento"
              onClick={() => scrollByDir(1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
