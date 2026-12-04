import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { MdLaptopChromebook } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import Button from "../../components/ui/Button";
import BrowserFrame from "../../components/ui/BrowserFrame";
import { whatsappLink } from "../../config/company";
import SonattaSite from "../../assets/sonatta_site.jpeg";
import FlightOnTime from "../../assets/FlightOnTime.jpeg";
import EmilyWebPainel from "../../assets/EmilyWebPainel.jpg";

const PROJECTS = [
  {
    key: "sonatta",
    image: SonattaSite,
    link: "https://sonattamusic.vercel.app/",
    domain: "sonattamusic.vercel.app",
    stack: ["React", "Tailwind"],
  },
  {
    key: "flight",
    image: FlightOnTime,
    link: "https://tech-flight.vercel.app/",
    domain: "tech-flight.vercel.app",
    stack: ["Java", "React", "Tailwind"],
  },
  {
    key: "emily",
    image: EmilyWebPainel,
    link: "https://emilyweb-three.vercel.app/",
    domain: "emilyweb-three.vercel.app",
    stack: ["React", "Supabase", "Tailwind"],
  },
];

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projetos" className="relative py-20 sm:py-24 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="reveal max-w-2xl mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t("site.projects.title")}
          </h2>
          <p className="mt-4 text-subtle leading-relaxed">{t("site.projects.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => {
            const base = `site.projects.items.${project.key}`;
            const benefits = t(`${base}.benefits`, { returnObjects: true });

            return (
              <article
                key={project.key}
                className="reveal flex flex-col rounded-2xl border border-line bg-surface p-5 hover:border-accent transition-colors duration-300"
                style={{ "--delay": `${i * 0.1}s` }}
              >
                <BrowserFrame
                  src={project.image}
                  domain={project.domain}
                  alt={t(`${base}.title`)}
                  className="mb-5"
                  imgClassName="h-44"
                />

                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-ink mb-3">
                    {t(`${base}.title`)}
                  </h3>
                  <p className="text-sm text-red-400 mb-2">{t(`${base}.problem`)}</p>
                  <p className="text-sm text-accent mb-4">{t(`${base}.solution`)}</p>

                  <ul className="space-y-2 mb-4">
                    {benefits.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-subtle">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono text-accent bg-accent/10 border border-accent/20 rounded px-1.5 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <Button href={project.link} name="site.projects.visit" Icon={MdLaptopChromebook} />
                  <Button
                    href={whatsappLink(t(`${base}.message`))}
                    name="site.projects.request"
                    variant="outline"
                    Icon={FaWhatsapp}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
