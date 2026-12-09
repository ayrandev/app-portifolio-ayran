import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Send, Star } from "lucide-react";
import Navbar from "../features/site/Navbar";
import Footer from "../features/site/Footer";
import TechBackground from "../components/ui/TechBackground";
import Button from "../components/ui/Button";
import { AFIPE_ICONE } from "../features/afipe/afipe";
import { whatsappLink } from "../config/company";

// mesmo visual dos campos do formulário de contato
const campo =
  "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-accent transition-colors";

/** chaves das opções (textos em site.afipeFeedback.*) */
const RENDAS = ["fixed", "variable", "both"];
const FACILIDADE = ["easy", "ok", "hard"];
const FUNCOES = ["home", "forecast", "add", "recurring", "reminders", "variable", "security"];
const PAGARIA = ["yes", "maybe", "no"];

/** Escolha única em "pílulas" (rádio acessível). */
function Opcoes({ nome, opcoes, valor, onChange, prefixo }) {
  const { t } = useTranslation();
  return (
    <div role="radiogroup" className="flex flex-wrap gap-2">
      {opcoes.map((op) => (
        <button
          key={op}
          type="button"
          role="radio"
          aria-checked={valor === op}
          onClick={() => onChange(nome, valor === op ? "" : op)}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            valor === op ? "border-accent bg-accent/10 text-accent" : "border-line text-subtle hover:text-ink"
          }`}
        >
          {t(`${prefixo}.${op}`)}
        </button>
      ))}
    </div>
  );
}

function Pergunta({ titulo, children }) {
  return (
    <fieldset className="border-t border-line pt-6">
      <legend className="mb-3 font-display font-semibold text-ink">{titulo}</legend>
      {children}
    </fieldset>
  );
}

/**
 * Formulário de feedback dos testadores do Afipe. Sem servidor: ao enviar, abre o WhatsApp com
 * as respostas prontas, como o formulário de contato da home.
 */
export default function AfipeFeedbackPage() {
  const { t } = useTranslation();
  const P = "site.afipeFeedback";
  const [f, setF] = useState({
    nome: "",
    renda: "",
    nota: 0,
    cadastro: "",
    funcoes: [],
    problemas: "",
    falta: "",
    pagaria: "",
    celular: "",
  });
  const muda = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const alterna = (op) =>
    setF((x) => ({ ...x, funcoes: x.funcoes.includes(op) ? x.funcoes.filter((o) => o !== op) : [...x.funcoes, op] }));

  useEffect(() => {
    document.title = "Feedback · Afipe";
    window.scrollTo(0, 0);
  }, []);

  const enviar = (e) => {
    e.preventDefault();
    const r = (k) => t(`${P}.msg.${k}`);
    const linhas = [
      t(`${P}.msg.hello`, { name: f.nome || t(`${P}.msg.anon`) }),
      f.nota && `⭐ ${r("rating")}: ${f.nota}/5`,
      f.renda && `💼 ${r("income")}: ${t(`${P}.income.${f.renda}`)}`,
      f.cadastro && `📝 ${r("onboarding")}: ${t(`${P}.onboarding.${f.cadastro}`)}`,
      f.funcoes.length && `💚 ${r("liked")}: ${f.funcoes.map((o) => t(`${P}.features.${o}`)).join(", ")}`,
      f.problemas && `⚠️ ${r("problems")}: ${f.problemas}`,
      f.falta && `💡 ${r("missing")}: ${f.falta}`,
      f.pagaria && `💳 ${r("pay")}: ${t(`${P}.pay.${f.pagaria}`)}`,
      f.celular && `📱 ${r("phone")}: ${f.celular}`,
    ].filter(Boolean);
    window.open(whatsappLink(linhas.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative min-h-screen bg-canvas overflow-clip">
      <TechBackground />
      <div className="relative z-10">
        <Navbar />
        <main className="max-w-2xl mx-auto px-6 pt-28 pb-16">
          <Link to="/afipe" className="inline-flex text-sm text-accent hover:underline">
            ← Afipe
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <img src={AFIPE_ICONE} alt="" className="w-12 h-12 rounded-2xl shadow-lg" />
            <span className="text-xs font-semibold uppercase tracking-widest text-subtle">{t(`${P}.badge`)}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-ink">{t(`${P}.title`)}</h1>
          <p className="mt-4 text-subtle leading-relaxed">{t(`${P}.subtitle`)}</p>

          <form onSubmit={enviar} className="mt-10 flex flex-col gap-8">
            <Pergunta titulo={t(`${P}.q.rating`)}>
              <div className="flex gap-1" role="radiogroup">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={f.nota === n}
                    aria-label={`${n}/5`}
                    onClick={() => muda("nota", f.nota === n ? 0 : n)}
                    className="p-1"
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${n <= f.nota ? "fill-accent text-accent" : "text-line"}`}
                      strokeWidth={1.5}
                    />
                  </button>
                ))}
              </div>
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.income`)}>
              <Opcoes nome="renda" opcoes={RENDAS} valor={f.renda} onChange={muda} prefixo={`${P}.income`} />
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.onboarding`)}>
              <Opcoes nome="cadastro" opcoes={FACILIDADE} valor={f.cadastro} onChange={muda} prefixo={`${P}.onboarding`} />
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.liked`)}>
              <div className="flex flex-wrap gap-2">
                {FUNCOES.map((op) => (
                  <button
                    key={op}
                    type="button"
                    aria-pressed={f.funcoes.includes(op)}
                    onClick={() => alterna(op)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      f.funcoes.includes(op)
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-line text-subtle hover:text-ink"
                    }`}
                  >
                    {t(`${P}.features.${op}`)}
                  </button>
                ))}
              </div>
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.problems`)}>
              <textarea
                rows={4}
                value={f.problemas}
                onChange={(e) => muda("problemas", e.target.value)}
                placeholder={t(`${P}.ph.problems`)}
                className={`${campo} resize-none`}
              />
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.missing`)}>
              <textarea
                rows={3}
                value={f.falta}
                onChange={(e) => muda("falta", e.target.value)}
                placeholder={t(`${P}.ph.missing`)}
                className={`${campo} resize-none`}
              />
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.pay`)}>
              <Opcoes nome="pagaria" opcoes={PAGARIA} valor={f.pagaria} onChange={muda} prefixo={`${P}.pay`} />
            </Pergunta>

            <Pergunta titulo={t(`${P}.q.about`)}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  value={f.nome}
                  onChange={(e) => muda("nome", e.target.value)}
                  placeholder={t(`${P}.ph.name`)}
                  aria-label={t(`${P}.ph.name`)}
                  className={campo}
                />
                <input
                  value={f.celular}
                  onChange={(e) => muda("celular", e.target.value)}
                  placeholder={t(`${P}.ph.phone`)}
                  aria-label={t(`${P}.ph.phone`)}
                  className={campo}
                />
              </div>
            </Pergunta>

            <div className="flex flex-col items-start gap-3 border-t border-line pt-6">
              <Button type="submit" name={`${P}.submit`} Icon={Send} />
              <p className="text-xs text-subtle">{t(`${P}.hint`)}</p>
            </div>
          </form>
        </main>
        <Footer />
      </div>
    </div>
  );
}
