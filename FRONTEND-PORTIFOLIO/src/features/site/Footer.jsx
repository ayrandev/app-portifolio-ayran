import { useTranslation } from "react-i18next";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { company } from "../../config/company";
import { irParaSecao } from "../../hooks/irParaSecao";

const LINKS = [
  { key: "home", id: "top" },
  { key: "services", id: "servicos" },
  { key: "projects", id: "projetos" },
  { key: "afipe", href: "/afipe" },
  { key: "about", id: "sobre" },
  { key: "contact", id: "contato" },
];

const SOCIALS = [
  { key: "instagram", Icon: FaInstagram, label: "Instagram" },
  { key: "linkedin", Icon: FaLinkedin, label: "LinkedIn" },
  { key: "github", Icon: FaGithub, label: "GitHub" },
];

export default function Footer() {
  const { t } = useTranslation();
  const socials = SOCIALS.filter(({ key }) => company[key]);

  return (
    <footer className="relative border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <div className="flex items-center gap-3">
            <img src="/Logo_Ayran.png" alt="" className="w-9 h-9 rounded-lg border border-line" />
            <span className="font-display font-semibold text-ink">{company.name}</span>
          </div>
          <p className="mt-3 text-sm text-subtle">{t("site.footer.tagline")}</p>
        </div>

        {/* navegação em linha, quebrando conforme a largura */}
        <nav aria-label={t("site.footer.navTitle")}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LINKS.map(({ key, id, href }) => (
              <li key={key}>
                <a
                  href={href ?? `/#${id}`}
                  onClick={id ? (e) => irParaSecao(e, id) : undefined}
                  className="text-subtle hover:text-accent transition-colors"
                >
                  {t(`site.nav.${key}`)}
                </a>
              </li>
            ))}
            <li>
              <a href="/afipe/privacidade" className="text-subtle hover:text-accent transition-colors">
                {t("site.footer.afipePrivacy")}
              </a>
            </li>
            <li>
              <a href="/afipe/termos" className="text-subtle hover:text-accent transition-colors">
                {t("site.footer.afipeTerms")}
              </a>
            </li>
          </ul>
        </nav>

        <div className="text-sm text-subtle md:text-right">
          <p>{company.whatsappDisplay}</p>
          {company.email && <p className="mt-1">{company.email}</p>}
          {company.address && <p className="mt-1">{company.address}</p>}
          <p className="mt-1">{company.city}</p>
          {socials.length > 0 && (
            <div className="mt-3 flex gap-3 md:justify-end">
              {socials.map(({ key, Icon, label }) => (
                <a
                  key={key}
                  href={company[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover:text-accent transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="max-w-6xl mx-auto px-6 pb-8 text-xs text-subtle/80">
        © {new Date().getFullYear()} {company.legalName || company.name}
        {company.cnpj && ` · ${t("site.footer.cnpj")} ${company.cnpj}`} · {t("site.footer.rights")}
      </p>
    </footer>
  );
}
