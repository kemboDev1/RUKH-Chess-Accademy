import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = [
  { labelKey: "common.home", href: "/" },
  { labelKey: "common.about", href: "/about" },
  { labelKey: "common.courses", href: "/courses" },
  { labelKey: "common.coaches", href: "/coaches" },
  { labelKey: "common.chess", href: "/chess-arena" },
];

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-accent-soft font-bold text-xs">
                R
              </div>
              <span className="font-bold heading text-lg">RUKH</span>
            </div>
            <p className="text-text-muted max-w-xs">
              {t("footer.tagline")}
            </p>
            <p className="mt-4 text-xs text-text-subtle">
              {t("footer.demo")}
            </p>
          </div>
          <div className="md:col-span-3 border-l border-border-soft pl-6">
            <h4 className="text-sm font-semibold text-text mb-4">{t("footer.links")}</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-text-muted hover:text-text transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 border-l border-border-soft pl-6">
            <h4 className="text-sm font-semibold text-text mb-4">{t("footer.contact")}</h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" /> {t("footer.address")}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" /> {t("footer.email")}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" /> {t("footer.phone")}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-subtle">
          <span>{t("footer.rights")}</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-text transition-colors">
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
