import "./PainSection.css";
import "./SolutionSection.css";

export function SolutionSection() {
  return (
    <section id="solucao" className="ta-section" aria-labelledby="solucao-title">
      <div className="ta-section__inner">
        <h2 id="solucao-title" className="ta-section__title">
          Uma solução completa, não um remédio isolado
        </h2>
        <p className="ta-section__lead">
          Três pilares que trabalham juntos nos 6 meses do programa particular.
        </p>
        <div className="ta-cards ta-cards--3">
          <article className="ta-card">
            <div className="ta-card__icon" aria-hidden>
              📊
            </div>
            <h3 className="ta-card__title">Scanner corporal 3D</h3>
            <p className="ta-card__body">
              Medidas objetivas e evolução real — visual e numérica — para você ver o progresso além da balança.
            </p>
          </article>
          <article className="ta-card">
            <div className="ta-card__icon" aria-hidden>
              📅
            </div>
            <h3 className="ta-card__title">Acompanhamento 6 meses</h3>
            <p className="ta-card__body">
              Programa particular com continuidade: ajustes ao longo do tempo, com time alinhado ao seu objetivo.
            </p>
          </article>
          <article className="ta-card">
            <div className="ta-card__icon" aria-hidden>
              💊
            </div>
            <h3 className="ta-card__title">Medicamentos + nutrição</h3>
            <p className="ta-card__body">
              Quando indicado, integração de GLP-1 (Ozempic, Mounjaro, Wegovy) com plano nutricional sustentável.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
