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
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "../features/site/Navbar";
import Footer from "../features/site/Footer";
import TechBackground from "../components/ui/TechBackground";
import Button from "../components/ui/Button";
import PhoneShot from "../features/afipe/PhoneShot";
import { AFIPE_ICONE, AFIPE_PRIVACIDADE, AFIPE_TELAS } from "../features/afipe/afipe";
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
                <div className="flex items-center gap-4">
                  <img src={AFIPE_ICONE} alt="Afipe" className="w-16 h-16 rounded-2xl" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {t("site.afipe.badge")}
                  </span>
                </div>
                <h1 className="mt-6 font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
                  {t("site.afipe.title")}
                </h1>
                <p className="mt-6 text-lg text-subtle leading-relaxed">{t("site.afipe.subtitle")}</p>
                <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                  <Smartphone className="w-4 h-4" />
                  {t("site.afipe.soon")}
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-3 max-w-xl">
                  <Button href={avisar} name="site.afipe.notify" Icon={FaWhatsapp} />
                  <Button href={AFIPE_PRIVACIDADE} name="site.afipe.privacy" variant="outline" Icon={ShieldCheck} />
                </div>
              </div>
              <div className="reveal flex justify-center" style={{ "--delay": "0.1s" }}>
                <PhoneShot src={AFIPE_TELAS[0].src} alt={t("site.afipe.screens.inicio")} className="w-64 sm:w-72" />
              </div>
            </div>
          </section>

          {/* recursos */}
          <section className="px-6 py-16">
            <div className="max-w-6xl mx-auto">
              <h2 className="reveal font-display text-3xl sm:text-4xl font-bold text-ink max-w-2xl">
                {t("site.afipe.featuresTitle")}
              </h2>
              <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recursos.map((r, i) => {
                  const Icone = ICONES[i] ?? Wallet;
                  return (
                    <article
                      key={r.title}
                      className="reveal rounded-2xl border border-line bg-surface p-6 hover:border-accent transition-colors duration-300"
                      style={{ "--delay": `${(i % 3) * 0.1}s` }}
                    >
                      <span className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                        <Icone className="w-5 h-5" />
                      </span>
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
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">
              <div className="reveal rounded-2xl border border-accent/30 bg-surface p-8">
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
              <div className="reveal rounded-2xl border border-line bg-surface p-8" style={{ "--delay": "0.1s" }}>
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
              </div>
            </div>
          </section>

          {/* lançamento */}
          <section className="px-6 py-20">
            <div className="reveal max-w-3xl mx-auto text-center rounded-3xl border border-line bg-surface/70 p-10">
              <h2 className="font-display text-3xl font-bold text-ink">{t("site.afipe.ctaTitle")}</h2>
              <p className="mt-4 text-subtle leading-relaxed">{t("site.afipe.ctaText")}</p>
              <div className="mt-6">
                <Button href={avisar} name="site.afipe.notify" Icon={FaWhatsapp} />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
