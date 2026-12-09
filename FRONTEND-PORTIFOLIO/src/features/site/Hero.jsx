import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import Button from "../../components/ui/Button";
import BrowserFrame from "../../components/ui/BrowserFrame";
import { company, whatsappLink } from "../../config/company";
import { irParaSecao } from "../../hooks/irParaSecao";
import PhoneShot from "../afipe/PhoneShot";
import { AFIPE_ICONE, AFIPE_PRIVACIDADE, AFIPE_TELAS } from "../afipe/afipe";
import SonattaSite from "../../assets/sonatta_site.jpeg";
import EmilyWebPainel from "../../assets/EmilyWebPainel.jpg";

/** tempo de cada slide (ms) */
const TEMPO = 8000;

/** Slide 1: o Afipe, produto próprio da AV, em destaque. */
function SlideAfipe() {
  const { t } = useTranslation();
  const destaques = t("site.afipe.highlights", { returnObjects: true });
  const [inicio, previsao] = AFIPE_TELAS;
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          <Smartphone className="w-3.5 h-3.5" />
          {t("site.afipe.soon")}
        </span>
        <div className="mt-6 flex items-center gap-3">
          <img src={AFIPE_ICONE} alt="" className="w-11 h-11 rounded-xl" />
          <span className="text-xs font-semibold uppercase tracking-widest text-subtle">{t("site.afipe.badge")}</span>
        </div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-bold leading-[1.08] text-ink text-balance">
          {t("site.afipe.title")}
        </h1>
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

/** Slide 2: sites e sistemas sob medida (o topo de antes). */
function SlideAv() {
  const { t } = useTranslation();
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-mono text-subtle">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          {company.city}
        </span>
        <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-bold leading-[1.08] text-ink text-balance">
          {t("site.hero.title")}
        </h2>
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
      <div className="relative mx-auto w-full max-w-lg h-[300px] sm:h-[380px]">
        <BrowserFrame
          src={SonattaSite}
          domain="sonattamusic.vercel.app"
          alt="Site da banda Sonatta"
          className="absolute right-0 top-0 w-[88%] shadow-2xl"
          imgClassName="h-52 sm:h-64"
        />
        <BrowserFrame
          src={EmilyWebPainel}
          domain="emilyweb-three.vercel.app"
          alt="Painel de confirmação de presença"
          className="absolute left-0 bottom-0 w-[68%] shadow-2xl"
          imgClassName="h-32 sm:h-40"
        />
      </div>
    </div>
  );
}

const SLIDES = [
  { key: "afipe", Conteudo: SlideAfipe },
  { key: "av", Conteudo: SlideAv },
];

/**
 * Topo da home em slides: o Afipe primeiro, depois os sites e sistemas da AV. Passa sozinho
 * (pausa com o mouse em cima, com o foco dentro ou com "reduzir movimento"), tem setas,
 * abas e arraste no celular.
 */
export default function Hero() {
  const { t } = useTranslation();
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toque = useRef(null);
  const ir = useCallback((i) => setAtual((i + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pausado || reduzir) return undefined;
    const id = setTimeout(() => ir(atual + 1), TEMPO);
    return () => clearTimeout(id);
  }, [atual, pausado, ir]);

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-6"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (toque.current ?? 0);
        if (Math.abs(dx) > 50) ir(atual + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* os slides ficam empilhados na mesma célula: a altura é a do maior e a troca é um fade */}
        <div className="grid">
          {SLIDES.map(({ key, Conteudo }, i) => (
            <div
              key={key}
              role="group"
              aria-roledescription="slide"
              aria-label={t(`site.hero.slides.${key}`)}
              aria-hidden={i !== atual}
              inert={i !== atual ? "" : undefined}
              // sai rápido e o próximo entra logo depois: os textos dos dois não se sobrepõem
              className={`col-start-1 row-start-1 transition-all ease-out ${
                i === atual
                  ? "opacity-100 translate-x-0 duration-500 delay-200"
                  : "opacity-0 pointer-events-none -translate-x-4 duration-200"
              }`}
            >
              <Conteudo />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center lg:justify-start gap-3">
          <button
            type="button"
            onClick={() => ir(atual - 1)}
            aria-label={t("site.hero.slides.prev")}
            className="w-9 h-9 rounded-full border border-line bg-surface/60 text-ink flex items-center justify-center hover:border-accent transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div role="tablist" className="flex gap-2">
            {SLIDES.map(({ key }, i) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={i === atual}
                onClick={() => ir(i)}
                className={`relative overflow-hidden rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                  i === atual ? "border-accent text-accent" : "border-line text-subtle hover:text-ink"
                }`}
              >
                {t(`site.hero.slides.${key}`)}
                {/* barrinha do tempo do slide atual */}
                {i === atual && !pausado && (
                  <span
                    key={atual}
                    aria-hidden
                    className="absolute left-0 bottom-0 h-0.5 bg-accent animate-[progresso_linear_forwards]"
                    style={{ animationDuration: `${TEMPO}ms` }}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => ir(atual + 1)}
            aria-label={t("site.hero.slides.next")}
            className="w-9 h-9 rounded-full border border-line bg-surface/60 text-ink flex items-center justify-center hover:border-accent transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
