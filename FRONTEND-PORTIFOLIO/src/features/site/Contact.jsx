import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MessageCircle, MapPin, Mail, Send } from "lucide-react";
import Button from "../../components/ui/Button";
import { company, whatsappLink } from "../../config/company";

const SERVICE_KEYS = ["sites", "menu", "portfolio", "quote", "management", "pos", "saas"];

const fieldClass =
  "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-accent transition-colors";

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", segment: "", service: "", message: "" });

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceLabel = form.service === "other"
      ? t("site.contact.form.other")
      : form.service && t(`site.services.items.${form.service}.title`);

    const lines = [
      t("site.contact.msg.hello", { name: form.name }),
      form.segment && t("site.contact.msg.segment", { segment: form.segment }),
      serviceLabel && t("site.contact.msg.service", { service: serviceLabel }),
      form.message,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="relative py-20 sm:py-24 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-start">
        <div className="reveal">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            {t("site.contact.title")}
          </h2>
          <p className="mt-4 text-subtle leading-relaxed max-w-md">{t("site.contact.subtitle")}</p>

          <div className="mt-8 flex flex-col gap-4 text-sm text-subtle">
            <span className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-accent" />
              <span className="font-display text-base text-ink">{company.whatsappDisplay}</span>
            </span>
            <span className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent" />
              {company.city}
            </span>
            {company.email && (
              <span className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                {company.email}
              </span>
            )}
          </div>

          <div className="mt-6 flex">
            <Button
              href={whatsappLink(t("site.hero.message"))}
              name="site.contact.whatsapp"
              Icon={MessageCircle}
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col gap-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-2 text-sm text-subtle" htmlFor="contact-name">
              {t("site.contact.form.name")}
              <input
                id="contact-name"
                name="name"
                required
                value={form.name}
                onChange={update}
                placeholder={t("site.contact.form.namePlaceholder")}
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-subtle" htmlFor="contact-segment">
              {t("site.contact.form.segment")}
              <input
                id="contact-segment"
                name="segment"
                value={form.segment}
                onChange={update}
                placeholder={t("site.contact.form.segmentPlaceholder")}
                className={fieldClass}
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm text-subtle" htmlFor="contact-service">
            {t("site.contact.form.service")}
            <select
              id="contact-service"
              name="service"
              value={form.service}
              onChange={update}
              className={fieldClass}
            >
              <option value="">{t("site.contact.form.servicePlaceholder")}</option>
              {SERVICE_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(`site.services.items.${key}.title`)}
                </option>
              ))}
              <option value="other">{t("site.contact.form.other")}</option>
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-subtle" htmlFor="contact-message">
            {t("site.contact.form.message")}
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={update}
              placeholder={t("site.contact.form.messagePlaceholder")}
              className={`${fieldClass} resize-none`}
            />
          </label>

          <div className="flex flex-col items-start gap-3">
            <Button type="submit" name="site.contact.form.submit" Icon={Send} />
            <p className="text-xs text-subtle">{t("site.contact.form.hint")}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
