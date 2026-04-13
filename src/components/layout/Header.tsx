import { useState } from "react";
import "./Header.css";

const NAV = [
  { href: "#hero", label: "Início" },
  { href: "#dor", label: "Sua história" },
  { href: "#solucao", label: "Solução" },
  { href: "#provas", label: "Resultados" },
  { href: "#quiz", label: "Quiz" },
  { href: "#contato", label: "Agendar" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="ta-header">
      <div className="ta-header__inner">
        <a className="ta-header__brand" href="#hero" onClick={close}>
          Dra. Tainã <span>Aci</span>
        </a>
        <button
          type="button"
          className="ta-header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="ta-header__toggle-bar" />
          <span className="ta-header__toggle-bar" />
          <span className="ta-header__toggle-bar" />
        </button>
        <nav
          id="main-nav"
          className={`ta-header__nav ${open ? "ta-header__nav--open" : ""}`}
          aria-label="Principal"
        >
          {NAV.map(({ href, label }) => (
            <a key={href} className="ta-header__link" href={href} onClick={close}>
              {label}
            </a>
          ))}
          <a className="ta-header__cta" href="#contato" onClick={close}>
            Agendar
          </a>
        </nav>
      </div>
    </header>
  );
}
