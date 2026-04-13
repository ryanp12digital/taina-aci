import { Button } from "../ui/Button";
import { getWhatsAppLink } from "../../lib/whatsapp";
import "./HeroSection.css";

export function HeroSection() {
  const wa = getWhatsAppLink(
    "Olá! Vim pela landing e quero agendar a consulta inicial do programa de obesidade."
  );

  return (
    <section id="hero" className="ta-hero" aria-labelledby="hero-title">
      <div className="ta-hero__mesh" aria-hidden />
      <svg className="ta-hero__blobs" aria-hidden viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="blob-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,252,249,0.35)" />
            <stop offset="100%" stopColor="rgba(255,252,249,0)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#blob-a)"
          className="ta-hero__blob"
          d="M420 20c60 40 100 120 80 200s-100 140-200 150-220-40-260-120 20-200 100-240 180-20 280 10z"
        />
      </svg>

      <div className="ta-hero__inner">
        <div className="ta-hero__copy">
          <p className="ta-hero__eyebrow ta-reveal">Programa particular · 6 meses</p>
          <h1 id="hero-title" className="ta-reveal">
            Perca peso de verdade sem efeito sanfona
          </h1>
          <p className="ta-hero__subtitle ta-reveal">
            Programa de 6 meses com endocrinologista, nutricionista parceira e scanner corporal 3D.
          </p>
          <ul className="ta-hero__list ta-reveal">
            <li>Endocrinologista especialista</li>
            <li>Nutricionista parceira</li>
            <li>Scanner corporal 3D</li>
            <li>Ozempic, Mounjaro e Wegovy quando indicados</li>
          </ul>
          <div className="ta-hero__keywords ta-reveal" aria-label="Tratamentos citados">
            <span className="ta-hero__keyword">Ozempic</span>
            <span className="ta-hero__keyword">Mounjaro</span>
            <span className="ta-hero__keyword">Wegovy</span>
          </div>
          <div className="ta-reveal">
            <Button
              href={wa}
              className="ta-hero__cta"
              {...(wa.startsWith("http")
                ? { target: "_blank" as const, rel: "noopener noreferrer" }
                : {})}
            >
              Agende consulta inicial
            </Button>
          </div>
        </div>

        <div className="ta-hero__visual ta-reveal">
          <div className="ta-hero__frame">
            <div
              className="ta-hero__placeholder"
              role="img"
              aria-label="Placeholder para imagem do scanner corporal before and after"
            >
              Área para foto do scanner (antes e depois). Substitua por imagem em{" "}
              <code>public/</code> quando o asset estiver pronto.
            </div>
          </div>
          <p className="ta-hero__caption">Ciência + acolhimento em cada etapa</p>
        </div>
      </div>
    </section>
  );
}
