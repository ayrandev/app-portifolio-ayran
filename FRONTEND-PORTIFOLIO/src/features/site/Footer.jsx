import { useTranslation } from "react-i18next";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { company } from "../../config/company";
import { irParaSecao } from "../../hooks/irParaSecao";

const LINKS = [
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
    <footer className="relative border-t border-line bg-surface/60">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src="/Logo_Ayran.png" alt="" className="w-9 h-9 rounded-lg border border-line" />
            <span className="font-display font-semibold text-ink">{company.name}</span>
          </div>
          <p className="mt-4 text-sm text-subtle max-w-xs">{t("site.footer.tagline")}</p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ink mb-4">{t("site.footer.navTitle")}</h4>
          <ul className="space-y-2">
            {LINKS.map(({ key, id, href }) => (
              <li key={key}>
                <a
                  href={href ?? `/#${id}`}
                  onClick={id ? (e) => irParaSecao(e, id) : undefined}
                  className="text-sm text-subtle hover:text-accent transition-colors">
                  {t(`site.nav.${key}`)}
                </a>
              </li>
            ))}
            <li>
              <a href="/afipe/privacidade" className="text-sm text-subtle hover:text-accent transition-colors">
                {t("site.footer.afipePrivacy")}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ink mb-4">{t("site.footer.contactTitle")}</h4>
          <ul className="space-y-2 text-sm text-subtle">
            <li>{company.whatsappDisplay}</li>
            {company.email && <li>{company.email}</li>}
            {company.address && <li>{company.address}</li>}
            <li>{company.city}</li>
          </ul>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-3">
              {socials.map(({ key, Icon, label }) => (
                <a
                  key={key}
                  href={company[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-subtle hover:text-accent transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <p className="max-w-6xl mx-auto px-6 py-5 text-xs text-subtle">
          © {new Date().getFullYear()} {company.legalName || company.name}
          {company.cnpj && ` · ${t("site.footer.cnpj")} ${company.cnpj}`} · {t("site.footer.rights")}
        </p>
      </div>
    </footer>
  );
}
