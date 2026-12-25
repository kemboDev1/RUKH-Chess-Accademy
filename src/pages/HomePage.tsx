import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronRight,
  Crown,
  Play,
  Shield,
  Snowflake,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Users,
} from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";
import { formatMoney } from "@/lib/translations";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const PILLAR_ICONS = [Crown, Users, Trophy, Swords];

export function HomePage() {
  const { t, lang } = useT();
  const { courses, coaches, tournaments, testimonials } = useAdminDataStore();
  const featuredCourses = courses.slice(0, 3);
  const featuredTournament = tournaments[0];

  return (
    <div className="overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="relative flex min-h-[100svh] items-center pt-20 pb-16 sm:pt-24">
        {/* Background Image + Cinematic Overlay */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero-chess.jpg"
            alt="RUKH Chess Academy Luxury Chessboard"
            className="h-full w-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--hero-overlay)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-transparent" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-ice/35 bg-ice/10 px-3.5 py-1.5 text-xs font-medium text-ice backdrop-blur-md"
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>{t.seasonBadge}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-6xl lg:text-7xl"
            >
              {t.hero.titleLine1}{" "}
              <span className="gold-gradient-text italic">
                {t.hero.titleHighlight}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e6c762] to-[#c0911f] px-7 py-3.5 text-sm font-semibold text-[#0b101b] shadow-lg shadow-gold/25 transition-all hover:brightness-110 active:scale-[0.98]"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/play"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/75 px-7 py-3.5 text-sm font-semibold text-text backdrop-blur-md transition-all hover:border-gold/60 hover:bg-surface active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-gold text-gold" />
                {t.hero.secondaryCta}
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="grid max-w-xl grid-cols-2 gap-4 pt-6 sm:grid-cols-4"
            >
              {[
                { value: "740+", label: t.hero.statStudents },
                { value: "12", label: t.hero.statCoaches },
                { value: "94%", label: t.hero.statWinRate },
                { value: "40+", label: t.hero.statTitles },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-gold/50 pl-3"
                >
                  <div className="font-mono text-2xl font-bold text-text">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-text-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Floating Interactive Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
          >
            <Link
              to="/play"
              className="group block rounded-3xl glass-card p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/45 chess-glow"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t.hero.cardLabel}
                </span>
                <Sparkles className="h-4 w-4 text-gold" />
              </div>

              {/* Stylized Miniature Winter Chessboard */}
              <div className="mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-gold/30 p-1.5 bg-surface-elevated">
                <div className="grid h-full w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-xl">
                  {Array.from({ length: 64 }).map((_, idx) => {
                    const row = Math.floor(idx / 8);
                    const col = idx % 8;
                    const isDark = (row + col) % 2 === 1;
                    const pieceMap: Record<number, string> = {
                      4: "♚", 11: "♟", 12: "♟", 19: "♞",
                      28: "♕", 35: "♗", 44: "♘", 52: "♙", 60: "♔",
                    };
                    const piece = pieceMap[idx];
                    const isWhitePiece = piece && "♔♕♗♘♙".includes(piece);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-center text-lg sm:text-xl select-none transition-colors ${
                          isDark
                            ? "bg-[#22324d] dark:bg-[#1e2d47]"
                            : "bg-[#d8e3f2] dark:bg-[#b8c7dc]"
                        }`}
                      >
                        {piece && (
                          <span
                            className={`drop-shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                              isWhitePiece ? "text-amber-50 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]" : "text-[#0b101b]"
                            }`}
                          >
                            {piece}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-text">
                    {t.hero.cardTitle}
                  </h3>
                  <p className="text-xs text-text-muted">{t.hero.cardDesc}</p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= PILLARS ================= */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-14 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-[0.24em] text-gold"
            >
              {t.home.pillarsTag}
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="mt-3 font-serif text-3xl font-bold text-text sm:text-5xl"
            >
              {t.home.pillarsTitle}
            </motion.h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? Shield;
              return (
                <motion.div
                  key={pillar.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  custom={i}
                  className="group rounded-2xl border border-border/80 bg-surface/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-text">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROGRAMS ================= */}
      <section className="relative py-20 sm:py-24 bg-surface/40 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                {t.home.programsTag}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-text sm:text-5xl">
                {t.home.programsTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-text-muted sm:text-base">
                {t.home.programsDesc}
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline shrink-0"
            >
              {t.common.viewAll}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx}
                className="group relative flex flex-col rounded-3xl border border-border/80 bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-2xl"
              >
                {course.popular && (
                  <span className="absolute right-5 top-5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
                    {t.common.popular}
                  </span>
                )}
                <span className="mb-4 inline-flex w-fit rounded-full bg-surface-elevated px-3 py-1 text-xs font-medium uppercase tracking-wider text-ice">
                  {t.courses.filters[course.level]}
                </span>
                <h3 className="font-serif text-2xl font-bold text-text">
                  {course.title[lang]}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted">
                  {course.description[lang]}
                </p>

                <div className="my-6 grid grid-cols-2 gap-3 rounded-2xl border border-border/60 bg-surface-elevated/70 p-3.5 text-xs">
                  <div>
                    <span className="block text-text-subtle">{t.courses.duration}</span>
                    <span className="font-semibold text-text">{course.duration}</span>
                  </div>
                  <div>
                    <span className="block text-text-subtle">{t.courses.coach}</span>
                    <span className="font-semibold text-text truncate block">{course.coachName}</span>
                  </div>
                </div>

                <div className="flex items-end justify-between border-t border-border/60 pt-5">
                  <div>
                    <div className="font-mono text-xl font-bold text-text">
                      {formatMoney(course.priceMonthly)}{" "}
                      <span className="text-xs font-sans font-normal text-text-muted">
                        {t.common.uzs}
                      </span>
                    </div>
                    <div className="text-[11px] text-text-subtle">
                      {course.spotsLeft} {t.common.spotsLeft}
                    </div>
                  </div>
                  <Link
                    to={`/register?course=${course.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-text px-4 py-2 text-xs font-semibold text-bg transition-all hover:bg-gold hover:text-[#0b101b]"
                  >
                    {t.common.enrollNow}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WINTER CUP BANNER ================= */}
      {featuredTournament && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="relative overflow-hidden rounded-[2rem] border border-ice/25 bg-surface shadow-2xl"
            >
              <div className="grid lg:grid-cols-12">
                <div className="relative min-h-[260px] lg:col-span-6">
                  <img
                    src="/images/academy-hall.jpg"
                    alt="RUKH Chess Academy Hall in Winter"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface" />
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 space-y-6">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-ice/35 bg-ice/10 px-3.5 py-1 text-xs font-semibold text-ice">
                    <Snowflake className="h-3.5 w-3.5" />
                    {t.home.winterTag}
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-text sm:text-4xl">
                    {featuredTournament.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                    {t.home.winterDesc}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-y border-border/70 py-4">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-text-subtle">
                        <Calendar className="h-3 w-3 text-gold" />
                        {t.home.winterDateLabel}
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold text-text">
                        {featuredTournament.date}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-text-subtle">
                        <Award className="h-3 w-3 text-gold" />
                        {t.home.winterPrizeLabel}
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold text-gold">
                        {featuredTournament.prizePool}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-text-subtle">
                        {t.home.winterSpotsLabel}
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold text-text">
                        {featuredTournament.participants}/{featuredTournament.maxParticipants}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3 text-sm font-semibold text-[#0b101b] shadow-md transition-all hover:brightness-110"
                    >
                      {t.common.enrollNow}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/play"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-text hover:border-gold/50 transition-colors"
                    >
                      {t.home.ctaPlay}
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ================= COACHES PREVIEW ================= */}
      <section className="py-20 sm:py-24 bg-surface/40 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                {t.home.coachesTag}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-text sm:text-5xl">
                {t.home.coachesTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-text-muted sm:text-base">
                {t.home.coachesDesc}
              </p>
            </div>
            <Link
              to="/coaches"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline shrink-0"
            >
              {t.common.viewAll}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {coaches.slice(0, 3).map((coach, idx) => (
              <motion.div
                key={coach.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx}
                className="group overflow-hidden rounded-3xl border border-border/80 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
                  <div className="absolute left-4 top-4 rounded-full border border-gold/50 bg-[#0b101b]/75 px-3 py-1 font-mono text-xs font-semibold text-gold backdrop-blur-md">
                    {coach.title} • {coach.rating}
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {coach.name}
                    </h3>
                    <p className="text-xs font-medium text-amber-200">
                      {coach.specialty[lang]}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              {t.home.testimonialsTag}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-text sm:text-5xl">
              {t.home.testimonialsTitle}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx}
                className="flex flex-col rounded-3xl border border-border/80 bg-surface/80 p-7 backdrop-blur-sm"
              >
                <div className="mb-4 flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-text-muted italic">
                  “{item.quote[lang]}”
                </p>
                <div className="mt-6 border-t border-border/60 pt-4">
                  <div className="font-serif text-base font-semibold text-text">
                    {item.author}
                  </div>
                  <div className="text-xs text-text-subtle">
                    {item.role[lang]}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="pb-24 pt-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-surface-elevated via-surface to-bg p-10 text-center sm:p-16 chess-glow">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-ice/15 blur-3xl" />
            <span className="relative text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              {t.home.ctaTag}
            </span>
            <h2 className="relative mt-3 font-serif text-3xl font-bold text-text sm:text-5xl">
              {t.home.ctaTitle}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm text-text-muted sm:text-base">
              {t.home.ctaDesc}
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-8 py-3.5 text-sm font-semibold text-[#0b101b] shadow-lg shadow-gold/25 hover:brightness-110 transition-all"
              >
                {t.home.ctaBtn}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/play"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-8 py-3.5 text-sm font-semibold text-text hover:border-gold/60 transition-all"
              >
                <Play className="h-4 w-4 fill-gold text-gold" />
                {t.home.ctaPlay}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
