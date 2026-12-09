import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Bell,
  CalendarRange,
  Check,
  Lock,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wallet,
  Zap,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "../features/site/Navbar";
import Footer from "../features/site/Footer";
import TechBackground from "../components/ui/TechBackground";
import Button from "../components/ui/Button";
import PhoneShot from "../features/afipe/PhoneShot";
import { AFIPE_FEEDBACK, AFIPE_ICONE, AFIPE_PRIVACIDADE, AFIPE_TELAS, AFIPE_TERMOS } from "../features/afipe/afipe";
import { whatsappLink } from "../config/company";
import useScrollReveal from "../hooks/useScrollReveal";

const ICONES = [ListChecks, CalendarRange, Zap, TrendingUp, Bell, Lock];

/** Página do Afipe: o que é, as telas, a privacidade e o aviso de lançamento. */
export default function AfipePage() {
  const { t } = useTranslation();
  useScrollReveal();
  useEffect(() => {
    document.title = "Afipe · Assistente Financeiro Pessoal";
    window.scrollTo(0, 0);
  }, []);

  const recursos = t("site.afipe.features", { returnObjects: true });
  const privacidade = t("site.afipe.privacyItems", { returnObjects: true });
  const plano = t("site.afipe.planItems", { returnObjects: true });
  const proposito = t("site.afipe.purpose.paragraphs", { returnObjects: true });
  const valores = t("site.afipe.purpose.values", { returnObjects: true });
  const avisar = whatsappLink(t("site.afipe.notifyMessage"));

  return (
    <div className="relative min-h-screen bg-canvas overflow-clip">
      <TechBackground />
      <div className="relative z-10">
        <Navbar />
        <main className="pt-16">
          {/* abertura */}
          <section className="px-6 py-16 sm:py-24">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14 items-center">
              <div className="reveal">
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
                <h1 className="mt-6 font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
                  {t("site.afipe.title")}
                </h1>
                <p className="mt-6 text-lg text-subtle leading-relaxed">{t("site.afipe.subtitle")}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={avisar} name="site.afipe.notify" Icon={FaWhatsapp} />
                  <Button href={AFIPE_PRIVACIDADE} name="site.afipe.privacy" variant="outline" Icon={ShieldCheck} />
                </div>
              </div>
              <div className="reveal relative flex items-start justify-center" style={{ "--delay": "0.1s" }}>
                <div className="absolute inset-10 rounded-full bg-accent/20 blur-3xl" aria-hidden />
                <PhoneShot src={AFIPE_TELAS[0].src} alt={t("site.afipe.screens.inicio")} className="relative w-44 sm:w-60 -rotate-3" />
                <PhoneShot
                  src={AFIPE_TELAS[1].src}
                  alt={t("site.afipe.screens.previsao")}
                  className="relative w-40 sm:w-52 mt-14 -ml-10 rotate-3"
                />
              </div>
            </div>
          </section>

          {/* propósito e valores */}
          <section className="px-6 py-16 sm:py-20">
            <div className="max-w-3xl mx-auto">
              <span className="reveal text-xs font-semibold uppercase tracking-widest text-accent">
                {t("site.afipe.purpose.eyebrow")}
              </span>
              <h2 className="reveal mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">
                {t("site.afipe.purpose.title")}
              </h2>
              <p className="reveal mt-8 border-l-2 border-accent pl-5 font-display text-xl sm:text-2xl text-ink leading-snug">
                {t("site.afipe.purpose.lead")}
              </p>
              <div className="mt-8 space-y-5 text-subtle leading-relaxed">
                {proposito.map((p) => (
                  <p key={p} className="reveal">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="max-w-6xl mx-auto mt-16">
              <h3 className="reveal font-display text-2xl font-bold text-ink">{t("site.afipe.purpose.valuesTitle")}</h3>
              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
                {valores.map((v, i) => (
                  <article
                    key={v.title}
                    className="reveal border-t border-line pt-6"
                    style={{ "--delay": `${(i % 5) * 0.08}s` }}
                  >
                    <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
                    <h4 className="mt-2 font-display text-lg font-semibold text-ink">{v.title}</h4>
                    <p className="mt-2 text-sm text-subtle leading-relaxed">{v.text}</p>
                  </article>
                ))}
              </div>
              <p className="reveal mt-12 max-w-2xl font-display text-lg text-ink">{t("site.afipe.purpose.closing")}</p>
            </div>
          </section>

          {/* recursos */}
          <section className="px-6 py-16">
            <div className="max-w-6xl mx-auto">
              <h2 className="reveal font-display text-3xl sm:text-4xl font-bold text-ink max-w-2xl">
                {t("site.afipe.featuresTitle")}
              </h2>
              <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {recursos.map((r, i) => {
                  const Icone = ICONES[i] ?? Wallet;
                  return (
                    <article
                      key={r.title}
                      className="reveal border-t border-line pt-6"
                      style={{ "--delay": `${(i % 3) * 0.1}s` }}
                    >
                      <Icone className="w-6 h-6 text-accent" strokeWidth={1.5} />
                      <h3 className="mt-4 font-display text-lg font-semibold text-ink">{r.title}</h3>
                      <p className="mt-2 text-sm text-subtle leading-relaxed">{r.text}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* telas */}
          <section className="px-6 py-16">
            <div className="max-w-6xl mx-auto">
              <h2 className="reveal font-display text-3xl sm:text-4xl font-bold text-ink">{t("site.afipe.screensTitle")}</h2>
              <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {AFIPE_TELAS.map((tela, i) => (
                  <figure key={tela.key} className="reveal" style={{ "--delay": `${i * 0.1}s` }}>
                    <PhoneShot src={tela.src} alt={t(`site.afipe.screens.${tela.key}`)} />
                    <figcaption className="mt-3 text-center text-sm text-subtle">
                      {t(`site.afipe.screens.${tela.key}`)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* privacidade e assinatura */}
          <section className="px-6 py-16">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16">
              <div className="reveal">
                <ShieldCheck className="w-8 h-8 text-accent" />
                <h2 className="mt-4 font-display text-2xl font-bold text-ink">{t("site.afipe.privacyTitle")}</h2>
                <p className="mt-3 text-subtle leading-relaxed">{t("site.afipe.privacyText")}</p>
                <ul className="mt-5 space-y-2">
                  {privacidade.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-subtle">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={AFIPE_PRIVACIDADE}
                  className="mt-6 inline-flex text-sm font-medium text-accent hover:underline"
                >
                  {t("site.afipe.privacyLink")} →
                </Link>
              </div>
              <div className="reveal lg:border-l lg:border-line lg:pl-16" style={{ "--delay": "0.1s" }}>
                <Wallet className="w-8 h-8 text-accent" />
                <h2 className="mt-4 font-display text-2xl font-bold text-ink">{t("site.afipe.planTitle")}</h2>
                <ul className="mt-5 space-y-3">
                  {plano.map((item) => (
                    <li key={item} className="flex gap-2 text-subtle">
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* preço de lançamento: vale para quem assinar no lançamento, enquanto mantiver a assinatura */}
                <div className="mt-6 border-l-2 border-accent pl-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent text-black px-3 py-1 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t("site.afipe.launch.badge")}
                  </span>
                  <p className="mt-3 font-display text-xl font-semibold text-ink">
                    {t("site.afipe.launch.monthly")}{" "}
                    <span className="text-subtle font-normal">{t("site.afipe.launch.or")}</span>{" "}
                    {t("site.afipe.launch.yearly")}
                  </p>
                  <p className="mt-1 text-sm text-subtle">
                    {t("site.afipe.launch.regular")} <s>{t("site.afipe.launch.regularPrices")}</s>
                  </p>
                  <p className="mt-2 text-xs text-subtle">{t("site.afipe.launch.note")}</p>
                </div>
                <Link to={AFIPE_TERMOS} className="mt-6 inline-flex text-sm font-medium text-accent hover:underline">
                  {t("site.afipe.termsLink")} →
                </Link>
              </div>
            </div>
          </section>

          {/* lançamento */}
          <section className="px-6 py-20">
            <div className="reveal max-w-2xl mx-auto text-center">
              <h2 className="font-display text-3xl font-bold text-ink">{t("site.afipe.ctaTitle")}</h2>
              <p className="mt-4 text-subtle leading-relaxed">{t("site.afipe.ctaText")}</p>
              <div className="mt-6">
                <Button href={avisar} name="site.afipe.notify" Icon={FaWhatsapp} />
              </div>
              {/* quem já está testando vai direto ao formulário */}
              <Link to={AFIPE_FEEDBACK} className="mt-6 inline-flex text-sm font-medium text-accent hover:underline">
                {t("site.afipeFeedback.cta")} →
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
