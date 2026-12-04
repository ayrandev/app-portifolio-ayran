import { useTranslation } from "react-i18next";
import { MapPin, MessageCircle, ArrowRight } from "lucide-react";
import Button from "../../components/ui/Button";
import BrowserFrame from "../../components/ui/BrowserFrame";
import { company, whatsappLink } from "../../config/company";
import SonattaSite from "../../assets/sonatta_site.jpeg";
import EmilyWebPainel from "../../assets/EmilyWebPainel.jpg";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="top" className="relative pt-32 pb-20 sm:pb-28 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-mono text-subtle">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            {company.city}
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] text-ink text-balance">
            {t("site.hero.title")}
          </h1>

          <p className="mt-6 text-lg text-subtle leading-relaxed max-w-xl">
            {t("site.hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={whatsappLink(t("site.hero.message"))}
              name="site.hero.cta"
              Icon={MessageCircle}
            />
            <Button
              href="#servicos"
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
    </section>
  );
}
