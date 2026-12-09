import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import { MdLaptopChromebook } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import Button from "../../components/ui/Button";
import BrowserFrame from "../../components/ui/BrowserFrame";
import { company, whatsappLink } from "../../config/company";
import { irParaSecao } from "../../hooks/irParaSecao";
import PhoneShot from "../afipe/PhoneShot";
import { AFIPE_ICONE, AFIPE_PRIVACIDADE, AFIPE_TELAS } from "../afipe/afipe";
import { projeto } from "./projetos";

const TITULO = "font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-bold leading-[1.08] text-ink text-balance";

/** Slide "Minhas soluções": sites e sistemas sob medida da AV, com Sonatta, Emily e o Afipe na montagem. */
function SlideAv() {
  const { t } = useTranslation();
  const sonatta = projeto("sonatta");
  const emily = projeto("emily");
  const [inicio] = AFIPE_TELAS;
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-mono text-subtle">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          {company.city}
        </span>
        <h1 className={`mt-6 ${TITULO}`}>{t("site.hero.title")}</h1>
        <p className="mt-6 text-lg text-subtle leading-relaxed max-w-xl">{t("site.hero.subtitle")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={whatsappLink(t("site.hero.message"))} name="site.hero.cta" Icon={MessageCircle} />
          <Button
            href="/#servicos"
            onClick={(e) => irParaSecao(e, "servicos")}
            name="site.hero.secondary"
            variant="outline"
            Icon={ArrowRight}
          />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-lg h-[320px] sm:h-[420px]">
        <BrowserFrame
          src={sonatta.image}
          domain={sonatta.domain}
          alt={t("site.projects.items.sonatta.title")}
          className="absolute left-0 top-0 w-[82%] shadow-2xl"
          imgClassName="h-48 sm:h-60"
        />
        <BrowserFrame
          src={emily.image}
          domain={emily.domain}
          alt={t("site.projects.items.emily.title")}
          className="absolute left-[6%] bottom-0 w-[62%] shadow-2xl"
          imgClassName="h-28 sm:h-36"
        />
        <PhoneShot
          src={inicio.src}
          alt={t("site.afipe.screens.inicio")}
          className="absolute right-0 top-[18%] w-28 sm:w-36 rotate-3 shadow-2xl"
        />
      </div>
    </div>
  );
}

/** Slide do Afipe, produto próprio da AV. */
function SlideAfipe() {
  const { t } = useTranslation();
  const destaques = t("site.afipe.highlights", { returnObjects: true });
  const [inicio, previsao] = AFIPE_TELAS;
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent text-black px-3 py-1 text-xs font-semibold">
            <Smartphone className="w-3.5 h-3.5" />
            {t("site.hero.slides.app")}
          </span>
          <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {t("site.afipe.soon")}
          </span>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <img src={AFIPE_ICONE} alt="" className="w-12 h-12 rounded-2xl shadow-lg" />
          <div>
            <p className="font-display text-lg font-semibold text-ink leading-tight">Afipe</p>
            <p className="text-xs text-subtle">{t("site.afipe.badge")}</p>
          </div>
        </div>
        <h2 className={`mt-4 ${TITULO}`}>{t("site.afipe.title")}</h2>
        <p className="mt-6 text-lg text-subtle leading-relaxed max-w-xl">{t("site.afipe.subtitle")}</p>
        <p className="mt-5 text-sm text-subtle">{destaques.join(" · ")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/afipe" name="site.afipe.more" Icon={ArrowRight} />
          <Button href={AFIPE_PRIVACIDADE} name="site.afipe.privacy" variant="outline" Icon={ShieldCheck} />
        </div>
      </div>
      <div className="relative mx-auto flex items-start justify-center h-[340px] sm:h-[460px] w-full max-w-md">
        <div className="absolute inset-10 rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <PhoneShot src={inicio.src} alt={t("site.afipe.screens.inicio")} className="relative w-44 sm:w-56 -rotate-3" />
        <PhoneShot
          src={previsao.src}
          alt={t("site.afipe.screens.previsao")}
          className="relative w-40 sm:w-52 mt-14 -ml-10 rotate-3"
        />
      </div>
    </div>
  );
}

/** Slide de um projeto entregue (Sonatta, Emily): textos da seção Projetos. */
function SlideProjeto({ chave }) {
  const { t } = useTranslation();
  const p = projeto(chave);
  const base = `site.projects.items.${chave}`;
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-medium text-subtle">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          {t("site.hero.slides.delivered")}
        </span>
        <h2 className={`mt-6 ${TITULO}`}>{t(`${base}.headline`)}</h2>
        <p className="mt-6 text-lg text-subtle leading-relaxed max-w-xl">{t(`${base}.pitch`)}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={p.link} name="site.projects.visit" Icon={MdLaptopChromebook} />
          <Button href={whatsappLink(t(`${base}.message`))} name="site.projects.request" variant="outline" Icon={FaWhatsapp} />
        </div>
      </div>
      {/* o mesmo site no computador e no celular */}
      <a href={p.link} target="_blank" rel="noreferrer" className="group relative block mx-auto w-full max-w-xl pb-10 sm:pb-0">
        <BrowserFrame
          src={p.image}
          domain={p.domain}
          alt={t(`${base}.title`)}
          className="w-[86%] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
          imgClassName="h-52 sm:h-72"
        />
        <PhoneShot
          src={p.celular}
          alt={t("site.hero.slides.mobileOf", { name: t(`site.hero.slides.${chave}`) })}
          className="absolute right-0 -bottom-2 sm:-bottom-10 w-28 sm:w-40 rotate-2 transition-transform duration-500 group-hover:-translate-y-2"
        />
      </a>
    </div>
  );
}

/** Ordem e tempo (ms) de cada slide; o Afipe fica mais tempo. */
const SLIDES = [
  { key: "av", tempo: 7000, Conteudo: SlideAv },
  { key: "afipe", tempo: 12000, Conteudo: SlideAfipe },
  { key: "sonatta", tempo: 7000, Conteudo: () => <SlideProjeto chave="sonatta" /> },
  { key: "emily", tempo: 7000, Conteudo: () => <SlideProjeto chave="emily" /> },
];

/** Faixa clicável numa lateral do topo, com uma seta discreta, para voltar ou avançar o slide. */
function Lateral({ lado, onClick, label }) {
  const Icone = lado === "esq" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group absolute inset-y-0 z-10 w-8 sm:w-14 lg:w-20 flex items-center justify-center text-subtle/40 hover:text-accent transition-colors ${
        lado === "esq" ? "left-0" : "right-0"
      }`}
    >
      <Icone className="w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:scale-110" strokeWidth={1.5} />
    </button>
  );
}

/**
 * Topo da home em slides: Minhas soluções, Afipe, Sonatta e Emily. Passa sozinho, também com o
 * mouse em cima; clicar no slide pausa e clicar de novo retoma (as setas, as bolinhas e o
 * arrastar também retomam), e com "reduzir movimento" não passa sozinho. As laterais voltam e avançam,
 * as bolinhas mostram o slide atual, e no celular dá para arrastar.
 */
export default function Hero() {
  const { t } = useTranslation();
  const [atual, setAtual] = useState(0);
  // parado: a pessoa clicou no slide para ler com calma
  const [parado, setParado] = useState(false);
  const toque = useRef(null);
  // trocar de slide pelos controles volta a passar sozinho
  const ir = useCallback((i) => {
    setParado(false);
    setAtual((i + SLIDES.length) % SLIDES.length);
  }, []);
  const tempo = SLIDES[atual].tempo;

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (parado || reduzir) return undefined;
    const id = setTimeout(() => ir(atual + 1), tempo);
    return () => clearTimeout(id);
  }, [atual, parado, ir, tempo]);

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 px-10 sm:px-16 lg:px-24"
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (toque.current ?? 0);
        if (Math.abs(dx) > 50) ir(atual + (dx < 0 ? 1 : -1));
      }}
    >
      <Lateral lado="esq" onClick={() => ir(atual - 1)} label={t("site.hero.slides.prev")} />
      <Lateral lado="dir" onClick={() => ir(atual + 1)} label={t("site.hero.slides.next")} />

      <div className="max-w-6xl mx-auto">
        {/* os slides ficam empilhados na mesma célula: a altura é a do maior */}
        {/* clicar no slide pausa; clicar de novo volta a passar (botões e links não contam) */}
        <div
          className="grid"
          onClick={(e) => {
            if (!e.target.closest("a, button")) setParado((p) => !p);
          }}
        >
          {SLIDES.map(({ key, Conteudo }, i) => (
            <div
              key={key}
              role="group"
              aria-roledescription="slide"
              aria-label={t(`site.hero.slides.${key}`)}
              aria-hidden={i !== atual}
              inert={i !== atual ? "" : undefined}
              // sai rápido e o próximo entra logo depois: os textos dos dois não se sobrepõem
              className={`col-start-1 row-start-1 self-center transition-all ease-out ${
                i === atual
                  ? "opacity-100 translate-x-0 duration-500 delay-200"
                  : "opacity-0 pointer-events-none -translate-x-4 duration-200"
              }`}
            >
              <Conteudo />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {SLIDES.map(({ key }, i) => (
            <button
              key={key}
              type="button"
              onClick={() => ir(i)}
              aria-label={t(`site.hero.slides.${key}`)}
              aria-current={i === atual}
              className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                i === atual ? "w-8 bg-line" : "w-1.5 bg-line hover:bg-subtle"
              }`}
            >
              {/* o atual enche conforme o tempo do slide */}
              {i === atual && (
                <span
                  key={`${atual}-${parado}`}
                  aria-hidden
                  className={`absolute inset-y-0 left-0 bg-accent ${parado ? "w-full" : "animate-[progresso_linear_forwards]"}`}
                  style={parado ? undefined : { animationDuration: `${tempo}ms` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
