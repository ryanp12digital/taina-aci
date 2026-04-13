import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { getWhatsAppLink } from "../../lib/whatsapp";
import { submitLead } from "../../lib/formSubmit";
import "./PainSection.css";
import "./QuizSection.css";
import "./FinalCtaSection.css";

export function FinalCtaSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  const wa = getWhatsAppLink("Olá! Quero agendar — últimas vagas do mês (landing).");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrMsg("");
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrMsg("Preencha nome, e-mail e WhatsApp.");
      return;
    }
    setStatus("sending");
    const res = await submitLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim() || "Agendamento — CTA final",
    });
    if (!res.ok) {
      setStatus("error");
      setErrMsg(res.error || "Não foi possível enviar.");
      return;
    }
    setStatus("done");
  }

  return (
    <section id="contato" className="ta-section ta-section--alt" aria-labelledby="contato-title">
      <div className="ta-section__inner">
        <h2 id="contato-title" className="ta-section__title">
          Últimas vagas do mês
        </h2>
        <p className="ta-section__lead">Garantia: resultados ou devolvemos — alinhamento claro na consulta inicial.</p>

        <div className="ta-cta-grid">
          <div>
            <p className="ta-guarantee">Resultados ou devolvemos.</p>
            <p style={{ marginTop: "1.25rem", color: "rgba(33,37,41,0.88)" }}>
              Prefere falar agora? Use o WhatsApp ao lado ou o botão flutuante na tela.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <Button
                href={wa}
                {...(wa.startsWith("http")
                  ? { target: "_blank" as const, rel: "noopener noreferrer" }
                  : {})}
              >
                Abrir WhatsApp
              </Button>
            </div>
          </div>

          <div className="ta-cta-form">
            {status === "done" ? (
              <div className="ta-quiz__success" role="status">
                <strong>Obrigado!</strong> Recebemos seu pedido de contato.
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="ta-field">
                  <label htmlFor="cta-name">Nome</label>
                  <input
                    id="cta-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="ta-field">
                  <label htmlFor="cta-email">E-mail</label>
                  <input
                    id="cta-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="ta-field">
                  <label htmlFor="cta-phone">WhatsApp</label>
                  <input
                    id="cta-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="ta-field">
                  <label htmlFor="cta-msg">Mensagem (opcional)</label>
                  <textarea
                    id="cta-msg"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                  />
                </div>
                {errMsg ? (
                  <p className="ta-quiz__err" role="alert">
                    {errMsg}
                  </p>
                ) : null}
                <Button type="submit" variant="primary" disabled={status === "sending"}>
                  {status === "sending" ? "Enviando…" : "Agendar agora"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
