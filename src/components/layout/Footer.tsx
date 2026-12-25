import { Link } from "react-router-dom";
import { Clock, Crown, Mail, MapPin, Phone, Snowflake } from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";

export function Footer() {
  const { t } = useT();
  const { academyAddress, academyEmail, academyPhone } = useAdminDataStore();

  return (
    <footer className="relative z-10 border-t border-border/70 bg-surface/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/40 bg-gold/15 text-gold">
                <Crown className="h-5 w-5" />
              </div>
              <div className="leading-none">
                <span className="block font-serif text-xl font-bold tracking-wider text-text">
                  {t.brand}
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-text-muted">
                  {t.brandSub}
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-text-muted">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-ice/30 bg-ice/10 px-3 py-1 text-xs font-medium text-ice">
              <Snowflake className="h-3.5 w-3.5" />
              {t.seasonBadge}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {t.footer.pages}
            </h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li><Link to="/" className="hover:text-text transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-text transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/courses" className="hover:text-text transition-colors">{t.nav.courses}</Link></li>
              <li><Link to="/coaches" className="hover:text-text transition-colors">{t.nav.coaches}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {t.footer.academy}
            </h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li><Link to="/play" className="hover:text-text transition-colors">{t.nav.play}</Link></li>
              <li><Link to="/register" className="hover:text-text transition-colors">{t.nav.register}</Link></li>
              <li><Link to="/admin/login" className="hover:text-text transition-colors">{t.nav.admin}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {t.footer.contact}
            </h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{academyAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{academyPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{academyEmail}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>{t.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} RUKH Chess Academy. {t.footer.rights}</p>
          <p className="font-mono tracking-wide">Winter Edition • UZ / RU / EN</p>
        </div>
      </div>
    </footer>
  );
}
