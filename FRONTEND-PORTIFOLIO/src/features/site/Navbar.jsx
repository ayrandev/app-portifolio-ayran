import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../components/ui/LanguageSwitcher";
import ThemeToggle from "../../theme/ThemeToggle";
import { company } from "../../config/company";
import { irParaSecao } from "../../hooks/irParaSecao";

// seções da home; o clique rola sem gravar "#secao" no endereço (ver irParaSecao)
const LINKS = [
  { key: "home", id: "top" },
  { key: "services", id: "servicos" },
  { key: "projects", id: "projetos" },
  { key: "about", id: "sobre" },
  { key: "contact", id: "contato" },
];

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="/"
          className="flex items-center gap-3 shrink-0"
          onClick={(e) => {
            setOpen(false);
            irParaSecao(e, "top");
          }}
        >
          <img src="/Logo_Ayran.png" alt="" className="w-9 h-9 rounded-lg border border-line" />
          <span className="font-display font-semibold text-ink text-sm sm:text-base">
            {company.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map(({ key, id }) => (
            <a
              key={key}
              href={`/#${id}`}
              onClick={(e) => irParaSecao(e, id)}
              className="text-sm text-subtle hover:text-accent transition-colors"
            >
              {t(`site.nav.${key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? t("site.nav.close") : t("site.nav.menu")}
            aria-expanded={open}
            className="md:hidden w-10 h-10 rounded-full border border-line bg-surface/80 flex items-center justify-center text-ink"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-canvas px-6 py-4 flex flex-col gap-1">
          {LINKS.map(({ key, id }) => (
            <a
              key={key}
              href={`/#${id}`}
              onClick={(e) => {
                setOpen(false);
                irParaSecao(e, id);
              }}
              className="py-3 text-ink hover:text-accent transition-colors"
            >
              {t(`site.nav.${key}`)}
            </a>
          ))}
          <div className="pt-3 sm:hidden">
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}
