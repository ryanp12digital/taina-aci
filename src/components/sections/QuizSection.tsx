import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { getWhatsAppLink } from "../../lib/whatsapp";
import { submitLead } from "../../lib/formSubmit";
import "./PainSection.css";
import "./QuizSection.css";

type Answers = {
  tratamentoObesidade: "sim" | "nao" | "";
  convenioRelatorio: "sim" | "nao" | "";
  glp1: "sim" | "nao" | "";
  modalidade: "online" | "presencial" | "";
};

const INITIAL: Answers = {
  tratamentoObesidade: "",
  convenioRelatorio: "",
  glp1: "",
  modalidade: "",
};

export function QuizSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(INITIAL);
  const [blockedConvenio, setBlockedConvenio] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  const waDuvidas = getWhatsAppLink(
    "Olá! Preenchi o quiz e tenho dúvida sobre convênio / reembolso do plano de saúde."
  );

  function resetQuiz() {
    setStep(0);
    setAnswers(INITIAL);
    setBlockedConvenio(false);
    setName("");
    setPhone("");
    setEmail("");
    setStatus("idle");
    setErrMsg("");
  }

  function setAnswer<K extends keyof Answers>(key: K, value: Answers[K]) {
    setAnswers((a) => ({ ...a, [key]: value }));
  }

  // Pergunta 1
  if (step === 0) {
    return (
      <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
        <div className="ta-section__inner">
          <h2 id="quiz-title" className="ta-section__title">
            Quiz rápido
          </h2>
          <p className="ta-section__lead">5 passos — veja se o programa faz sentido para você.</p>
          <div className="ta-quiz">
            <p className="ta-quiz__progress">Pergunta 1 de 5</p>
            <h3 className="ta-quiz__question">Já fez tratamento para obesidade?</h3>
            <div className="ta-quiz__actions">
              <Button
                variant="primary"
                onClick={() => {
                  setAnswer("tratamentoObesidade", "sim");
                  setStep(1);
                }}
              >
                Sim
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setAnswer("tratamentoObesidade", "nao");
                  setStep(1);
                }}
              >
                Não
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Pergunta 2 — filtro convênio
  if (step === 1 && !blockedConvenio) {
    return (
      <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
        <div className="ta-section__inner">
          <h2 id="quiz-title" className="ta-section__title">
            Quiz rápido
          </h2>
          <p className="ta-section__lead">Pergunta crítica para alinhar expectativas.</p>
          <div className="ta-quiz">
            <p className="ta-quiz__progress">Pergunta 2 de 5</p>
            <h3 className="ta-quiz__question">Precisa de relatório para reembolso do plano de saúde (convênio)?</h3>
            <div className="ta-quiz__actions">
              <Button
                variant="primary"
                onClick={() => {
                  setAnswer("convenioRelatorio", "sim");
                  setBlockedConvenio(true);
                }}
              >
                Sim
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setAnswer("convenioRelatorio", "nao");
                  setStep(2);
                }}
              >
                Não
              </Button>
            </div>
            <p className="ta-quiz__note">
              Este programa é <strong>particular</strong>. Documentação para convênio não faz parte do escopo.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (blockedConvenio) {
    return (
      <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
        <div className="ta-section__inner">
          <h2 id="quiz-title" className="ta-section__title">
            Quiz rápido
          </h2>
          <div className="ta-quiz">
            <div className="ta-quiz__blocked">
              <h3>Obrigada pela honestidade</h3>
              <p>
                O foco aqui é acompanhamento particular com endocrino, nutri e scanner — sem emissão de relatórios para
                reembolso de convênio. Se isso é essencial para você, podemos não ser o melhor encaixe agora.
              </p>
              <p>Se quiser tirar dúvidas ou conhecer outras opções, fale com a equipe no WhatsApp.</p>
              <div className="ta-quiz__actions" style={{ marginTop: "1.25rem" }}>
                <Button
                  href={waDuvidas}
                  {...(waDuvidas.startsWith("http")
                    ? { target: "_blank" as const, rel: "noopener noreferrer" }
                    : {})}
                >
                  WhatsApp — tirar dúvidas
                </Button>
                <Button variant="secondary" onClick={resetQuiz}>
                  Refazer quiz
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Pergunta 3
  if (step === 2) {
    return (
      <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
        <div className="ta-section__inner">
          <h2 id="quiz-title" className="ta-section__title">
            Quiz rápido
          </h2>
          <div className="ta-quiz">
            <p className="ta-quiz__progress">Pergunta 3 de 5</p>
            <h3 className="ta-quiz__question">Tem interesse em Ozempic, Mounjaro ou Wegovy, se indicados?</h3>
            <div className="ta-quiz__actions">
              <Button
                variant="primary"
                onClick={() => {
                  setAnswer("glp1", "sim");
                  setStep(3);
                }}
              >
                Sim
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setAnswer("glp1", "nao");
                  setStep(3);
                }}
              >
                Não
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Pergunta 4
  if (step === 3) {
    return (
      <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
        <div className="ta-section__inner">
          <h2 id="quiz-title" className="ta-section__title">
            Quiz rápido
          </h2>
          <div className="ta-quiz">
            <p className="ta-quiz__progress">Pergunta 4 de 5</p>
            <h3 className="ta-quiz__question">Prefere atendimento online ou presencial?</h3>
            <div className="ta-quiz__actions">
              <Button
                variant="primary"
                onClick={() => {
                  setAnswer("modalidade", "online");
                  setStep(4);
                }}
              >
                Online
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setAnswer("modalidade", "presencial");
                  setStep(4);
                }}
              >
                Presencial
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Passo 5 — contato
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrMsg("");
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrMsg("Preencha nome, WhatsApp e e-mail.");
      return;
    }
    setStatus("sending");
    const quizAnswers: Record<string, string> = {
      tratamentoObesidade: answers.tratamentoObesidade,
      convenioRelatorio: answers.convenioRelatorio,
      glp1: answers.glp1,
      modalidade: answers.modalidade,
    };
    const res = await submitLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: "Lead via quiz da landing",
      quizAnswers,
    });
    if (!res.ok) {
      setStatus("error");
      setErrMsg(res.error || "Não foi possível enviar. Tente novamente.");
      return;
    }
    setStatus("done");
  }

  return (
    <section id="quiz" className="ta-section" aria-labelledby="quiz-title">
      <div className="ta-section__inner">
        <h2 id="quiz-title" className="ta-section__title">
          Quiz rápido
        </h2>
        <div className="ta-quiz">
          <p className="ta-quiz__progress">Passo 5 de 5</p>
          <h3 className="ta-quiz__question">Seus dados para retorno</h3>
          {status === "done" ? (
            <div className="ta-quiz__success" role="status">
              <strong>Recebemos suas respostas.</strong> Em breve a equipe entra em contato pelo WhatsApp ou e-mail.
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="ta-field">
                <label htmlFor="quiz-name">Nome</label>
                <input
                  id="quiz-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="ta-field">
                <label htmlFor="quiz-phone">WhatsApp</label>
                <input
                  id="quiz-phone"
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
                <label htmlFor="quiz-email">E-mail</label>
                <input
                  id="quiz-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              {errMsg ? (
                <p className="ta-quiz__err" role="alert">
                  {errMsg}
                </p>
              ) : null}
              <div className="ta-quiz__actions">
                <Button type="submit" variant="primary" disabled={status === "sending"}>
                  {status === "sending" ? "Enviando…" : "Enviar"}
                </Button>
                <Button type="button" variant="secondary" onClick={() => setStep(3)}>
                  Voltar
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
