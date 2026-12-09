import { isValidElement } from "react";
import { useTranslation } from "react-i18next";

export default function Button({ Icon, name, onClick, href, variant = "primary", type = "button" }) {
  const { t } = useTranslation();

  const variants = {
    primary:
      "bg-accent text-black border border-accent hover:brightness-110 shadow-[0_0_25px_-5px_var(--color-accent)] hover:shadow-[0_0_35px_-5px_var(--color-accent)]",

    outline:
      "bg-surface/60 backdrop-blur-xl border border-line text-ink hover:border-accent",
  };

  const renderIcon = () => {
    if (!Icon) return null;
    if (isValidElement(Icon)) return Icon;
    return <Icon />;
  };

  const className = `
    rounded-xl h-12 w-full max-w-[320px]
    flex items-center justify-center gap-2
    font-medium text-sm
    transition-all duration-300 ease-in-out
    hover:scale-[1.05]
    active:scale-[0.97]
    px-6
    ${variants[variant]}
  `;

  const content = (
    <>
      {renderIcon()}
      <span>{t(name)}</span>
    </>
  );

  return (
    <div className="pt-2 flex justify-center">
      {href ? (
        <a href={href} onClick={onClick} target={/^https?:/.test(href) ? "_blank" : undefined} rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={className}>
          {content}
        </button>
      )}
    </div>
  );
}
