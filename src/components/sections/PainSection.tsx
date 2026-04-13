import "./PainSection.css";

export function PainSection() {
  return (
    <section id="dor" className="ta-section ta-section--alt" aria-labelledby="dor-title">
      <div className="ta-section__inner">
        <h2 id="dor-title" className="ta-section__title">
          A dor que a gente conhece bem
        </h2>
        <p className="ta-section__lead">
          Você é executiva ou executivo entre 31 e 50 anos? Trabalha demais, ganha peso e quer uma solução definitiva — com acolhimento e ciência.
        </p>
        <div className="ta-cards ta-cards--2">
          <article className="ta-card">
            <p className="ta-card__label">Persona 1</p>
            <h3 className="ta-card__title">Executivo supercansado</h3>
            <p className="ta-card__body">
              Trabalho sempre em primeiro lugar e a saúde vai ficando para depois. O peso sobe, a energia cai e cada nova dieta vira mais um ciclo de frustração.
            </p>
            <p className="ta-card__footer">Precisa de resultados acompanhados, com clareza semana a semana.</p>
          </article>
          <article className="ta-card">
            <p className="ta-card__label">Persona 2</p>
            <h3 className="ta-card__title">Mulher na menopausa</h3>
            <p className="ta-card__body">
              Hormônios em mudança, efeito sanfona e a sensação de que “nada funciona mais” — mesmo quando você se esforça ao máximo.
            </p>
            <p className="ta-card__footer">Quer acolhimento, escuta ativa e plano baseado em evidência.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
