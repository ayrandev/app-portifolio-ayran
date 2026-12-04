import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  const steps = t("site.about.steps", { returnObjects: true });

  return (
    <section id="sobre" className="relative py-20 sm:py-24 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-start">
        <div className="reveal">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t("site.about.title")}
          </h2>
          <p className="mt-6 text-subtle leading-relaxed">{t("site.about.p1")}</p>
          <p className="mt-4 text-subtle leading-relaxed">{t("site.about.p2")}</p>
        </div>

        <div className="reveal rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="font-display text-sm font-semibold text-subtle uppercase tracking-widest mb-6">
            {t("site.about.stepsTitle")}
          </h3>
          <ol className="space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="w-8 h-8 shrink-0 rounded-full border border-accent/40 bg-accent/10 text-accent font-display font-semibold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-display font-semibold text-ink">{step.title}</h4>
                  <p className="mt-1 text-sm text-subtle leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
