import { useTranslation } from "react-i18next";
import { Check, ShieldCheck, Smartphone } from "lucide-react";
import Button from "../../components/ui/Button";
import PhoneShot from "../afipe/PhoneShot";
import { AFIPE_ICONE, AFIPE_PRIVACIDADE, AFIPE_TELAS } from "../afipe/afipe";

/** Seção da home que apresenta o Afipe, o app próprio da AV Soluções Digitais. */
export default function AfipeHighlight() {
  const { t } = useTranslation();
  const destaques = t("site.afipe.highlights", { returnObjects: true });
  const [inicio, previsao] = AFIPE_TELAS;

  return (
    <section id="afipe" className="relative py-20 sm:py-24 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center rounded-3xl border border-line bg-surface/70 p-8 sm:p-12">
        <div className="reveal">
          <div className="flex items-center gap-3">
            <img src={AFIPE_ICONE} alt="" className="w-12 h-12 rounded-xl" />
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">{t("site.afipe.badge")}</span>
          </div>
          <h2 className="mt-6 font-display text-3xl sm:text-4xl font-bold text-ink">{t("site.afipe.title")}</h2>
          <p className="mt-4 text-subtle leading-relaxed">{t("site.afipe.subtitle")}</p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-2">
            {destaques.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-subtle">
                <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            <Smartphone className="w-4 h-4" />
            {t("site.afipe.soon")}
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3 max-w-xl">
            <Button href="/afipe" name="site.afipe.more" />
            <Button href={AFIPE_PRIVACIDADE} name="site.afipe.privacy" variant="outline" Icon={ShieldCheck} />
          </div>
        </div>

        <div className="reveal flex justify-center gap-5" style={{ "--delay": "0.1s" }}>
          <PhoneShot src={inicio.src} alt={t("site.afipe.screens.inicio")} className="w-44 sm:w-56" />
          <PhoneShot
            src={previsao.src}
            alt={t("site.afipe.screens.previsao")}
            className="w-44 sm:w-56 mt-12 hidden sm:block"
          />
        </div>
      </div>
    </section>
  );
}
