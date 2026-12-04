import { useTranslation } from "react-i18next";
import {
  Globe,
  UtensilsCrossed,
  Briefcase,
  Calculator,
  LayoutDashboard,
  CreditCard,
  Cloud,
  ArrowUpRight,
} from "lucide-react";
import { whatsappLink } from "../../config/company";

const TIER1 = [
  { key: "sites", Icon: Globe },
  { key: "menu", Icon: UtensilsCrossed },
  { key: "portfolio", Icon: Briefcase },
  { key: "quote", Icon: Calculator },
];

const TIER2 = [
  { key: "management", Icon: LayoutDashboard },
  { key: "pos", Icon: CreditCard },
  { key: "saas", Icon: Cloud },
];

function ServiceCard({ serviceKey, Icon, delay }) {
  const { t } = useTranslation();
  const base = `site.services.items.${serviceKey}`;
  const tags = t(`${base}.tags`, { returnObjects: true });

  return (
    <div
      className="reveal flex flex-col p-6 rounded-2xl bg-surface/70 border border-line hover:border-accent transition-colors duration-300"
      style={{ "--delay": `${delay}s` }}
    >
      <Icon className="w-7 h-7 text-accent mb-4" strokeWidth={1.5} />
      <h3 className="font-display text-lg font-semibold text-ink mb-2">{t(`${base}.title`)}</h3>
      <p className="text-sm text-subtle leading-relaxed mb-4 flex-1">{t(`${base}.pitch`)}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {tags.map((tag) => (
          <span key={tag} className="text-[11px] text-accent bg-accent/10 rounded-full px-2.5 py-0.5">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={whatsappLink(t(`${base}.message`))}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors"
      >
        {t("site.services.cta")}
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  );
}

export default function Services() {
  const { t } = useTranslation();

  return (
    <section id="servicos" className="relative py-20 sm:py-24 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="reveal max-w-2xl mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t("site.services.title")}
          </h2>
          <p className="mt-4 text-subtle leading-relaxed">{t("site.services.subtitle")}</p>
        </div>

        <h3 className="reveal font-display text-sm font-semibold text-subtle uppercase tracking-widest mb-5">
          {t("site.services.tier1")}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {TIER1.map(({ key, Icon }, i) => (
            <ServiceCard key={key} serviceKey={key} Icon={Icon} delay={i * 0.08} />
          ))}
        </div>

        <div className="rounded-3xl border border-accent/30 bg-accent/5 p-6 sm:p-8">
          <div className="reveal mb-6">
            <h3 className="font-display text-xl font-semibold text-ink">
              {t("site.services.tier2")}
              <span className="ml-2 text-sm font-normal text-subtle">
                — {t("site.services.tier2Hint")}
              </span>
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TIER2.map(({ key, Icon }, i) => (
              <ServiceCard key={key} serviceKey={key} Icon={Icon} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
