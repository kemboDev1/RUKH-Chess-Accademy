import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Globe2, GraduationCap, Users } from "lucide-react";
import { useT } from "@/lib/useT";
import { useAdminDataStore } from "@/store/adminData";

export function CoachesPage() {
  const { t, lang } = useT();
  const coaches = useAdminDataStore((s) => s.coaches);

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-4"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            {t.coaches.tag}
          </span>
          <h1 className="font-serif text-4xl font-bold text-text sm:text-6xl">
            {t.coaches.title}
          </h1>
          <p className="text-base text-text-muted sm:text-lg">
            {t.coaches.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 space-y-8">
          {coaches.map((coach, idx) => (
            <motion.div
              key={coach.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="grid overflow-hidden rounded-[2rem] border border-border/80 bg-surface lg:grid-cols-12 hover:border-gold/45 transition-colors shadow-lg"
            >
              <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:col-span-4 bg-surface-elevated">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute left-4 top-4 rounded-full border border-gold/50 bg-[#0b101b]/80 px-3.5 py-1 font-mono text-xs font-bold text-gold backdrop-blur-md">
                  {coach.title} • {coach.rating}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-ice">
                    {coach.specialty[lang]}
                  </span>
                  <h2 className="mt-1.5 font-serif text-3xl font-bold text-text sm:text-4xl">
                    {coach.name}
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                    {coach.bio[lang]}
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-2xl border border-border/70 bg-surface-elevated p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-text-subtle">
                        <Award className="h-3.5 w-3.5 text-gold" />
                        {t.coaches.rating}
                      </div>
                      <div className="mt-1 font-mono text-lg font-bold text-text">
                        {coach.rating}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface-elevated p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-text-subtle">
                        <GraduationCap className="h-3.5 w-3.5 text-gold" />
                        {t.coaches.experience}
                      </div>
                      <div className="mt-1 font-mono text-lg font-bold text-text">
                        {coach.experienceYears} {t.coaches.years}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface-elevated p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-text-subtle">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        {t.coaches.students}
                      </div>
                      <div className="mt-1 font-mono text-lg font-bold text-text">
                        {coach.studentsCount}+
                      </div>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface-elevated p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-text-subtle">
                        <Globe2 className="h-3.5 w-3.5 text-gold" />
                        {t.coaches.languages}
                      </div>
                      <div className="mt-1 text-sm font-bold text-text">
                        {coach.languages.join(" • ")}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {coach.achievements.map((ach) => (
                      <span
                        key={ach}
                        className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold"
                      >
                        {ach}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-2.5 text-sm font-semibold text-[#0b101b] hover:brightness-110 transition-all"
                  >
                    {t.coaches.bookLesson}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
