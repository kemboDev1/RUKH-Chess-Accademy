import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, Users, Clock, Sparkles, Check, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading, SectionContainer } from "@/components/ui/SectionHeading";
import { programs } from "@/data/programs";
import { coaches } from "@/data/coaches";
import { testimonials } from "@/data/content";
import { events } from "@/data/content";

export function HomePage() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,175,55,0.08),transparent_60%)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.8 }}
        className="sticky top-0 z-20 bg-surface/80 backdrop-blur border-b border-border/50"
      >
        <div className="px-6 md:px-12 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold heading text-xl tracking-tight">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-accent-soft text-sm">
              R
            </div>
            <span>RUKH</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/courses" className="hover:text-accent transition-colors">
              {t("common.courses")}
            </Link>
            <Link to="/coaches" className="hover:text-accent transition-colors">
              {t("common.coaches")}
            </Link>
            <Link to="/chess-arena" className="hover:text-accent transition-colors">
              {t("common.chess")}
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link to="/courses">{t("common.enroll")}</Link>
            </Button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative px-6 md:px-12 pt-20 pb-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-soft bg-accent-soft/10 px-3 py-1 text-xs font-medium text-accent">
                <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                {t("home.intro.title") && "Premium chess education"}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold heading tracking-tight leading-tight text-text">
                {t("home.hero.headline")}
              </h1>
              <p className="text-lg md:text-xl text-text-muted leading-relaxed">
                {t("home.hero.subheadline")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="w-full sm:w-auto">
                  <Link to="/courses">{t("home.hero.primaryCta")}</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                  <Link to="/chess-arena">{t("home.hero.secondaryCta")}</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Free trial lesson</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-text-subtle" />
                  <span>500+ students worldwide</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full max-w-xs">
                  <div className="absolute -inset-0.5 bg-accent rounded-2xl blur opacity-30 animate-[spin_8s_linear_infinite]" />
                  <div className="relative rounded-2xl border border-border bg-card p-4 shadow-lg">
                    <div className="grid grid-cols-3 gap-1 p-1 bg-surface rounded-xl">
                      {[...Array(9)].map((_, i) => (
                        <div
                          key={i}
                          className={`aspect-square ${i % 2 === 0 ? "bg-card" : "bg-accent/10"} rounded-md`}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
                      <span>Interactive board</span>
                      <span className="text-accent">● Playing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <SectionContainer padding="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="px-6 md:px-12"
        >
          <SectionHeading
            title={t("home.intro.title")}
            subtitle={t("home.intro.text")}
          />
        </motion.div>

        <StatsSection />
        <ProgramsSection />
        <WhySection />
        <CoachesSection />
        <TestimonialsSection />
        <EventsSection />
        <ArenaSection />
        <CtaSection />
      </SectionContainer>
    </section>
  );
}

function StatsSection() {
  const { t } = useTranslation();
  const stats = [
    { value: "500+", label: t("home.stats.students.label") },
    { value: "12", label: t("home.stats.coaches.label") },
    { value: "6", label: t("home.stats.programs.label") },
    { value: "24", label: t("home.stats.tournaments.label") },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold heading text-text mb-8 text-center">
          {t("home.stats.title")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <Card key={s.label} variant="elevated" className="p-6 text-center">
              <div className="text-3xl font-bold text-text">{s.value}</div>
              <div className="mt-2 text-sm text-text-muted">{s.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProgramsSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <SectionHeading
            title={t("home.programs.title")}
            subtitle={t("home.programs.subtitle")}
            titleClassName="text-2xl md:text-3xl text-left"
            className="text-left"
          />
          <Button asChild size="sm">
            <Link to="/courses">{t("home.programs.viewAll")}</Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((p) => (
            <Card key={p.id} className="p-6 hover:shadow-lg transition-shadow group">
              <div className="w-10 h-10 rounded-lg bg-accent-soft/10 flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-accent-soft transition-colors">
                {p.icon}
              </div>
              <CardTitle className="mb-2">{p.title}</CardTitle>
              <CardDescription>{p.shortDescription}</CardDescription>
              <CardContent className="pt-4">
                <div className="space-y-2 text-sm text-text-muted">
                  <div className="flex items-center gap-2">
                    <Badge variant="level">{p.level}</Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> <span>{p.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> <span>{p.ageGroup}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to="/courses">{t("common.learnMore")}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function WhySection() {
  const { t } = useTranslation();
  const items = [
    { title: t("home.why.items.0.title"), text: t("home.why.items.0.text"), icon: <Users className="w-5 h-5" /> },
    { title: t("home.why.items.1.title"), text: t("home.why.items.1.text"), icon: <Clock className="w-5 h-5" /> },
    { title: t("home.why.items.2.title"), text: t("home.why.items.2.text"), icon: <Check className="w-5 h-5" /> },
    { title: t("home.why.items.3.title"), text: t("home.why.items.3.text"), icon: <Sparkles className="w-5 h-5" /> },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={t("home.why.title")}
          subtitle={t("home.why.subtitle")}
          titleClassName="text-2xl md:text-3xl"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {items.map((item, i) => (
            <Card key={i} className="p-6">
              <div className="w-10 h-10 rounded-lg bg-accent-soft/10 flex items-center justify-center text-accent mb-4">
                {item.icon}
              </div>
              <CardTitle className="mb-2">{item.title}</CardTitle>
              <CardDescription>{item.text}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function CoachesSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <SectionHeading
            title={t("home.coaches.title")}
            subtitle={t("home.coaches.subtitle")}
            titleClassName="text-2xl md:text-3xl text-left"
            className="text-left"
          />
          <Button asChild size="sm">
            <Link to="/coaches">{t("home.coaches.viewAll")}</Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {coaches.slice(0, 4).map((c) => (
            <Card key={c.id} className="p-5 group">
              <div className="relative">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-40 object-cover rounded-xl bg-surface"
                />
              </div>
              <div className="mt-4">
                <CardTitle className="text-base mb-1">{c.name}</CardTitle>
                <div className="text-xs text-accent font-medium mb-1">{c.title}</div>
                <div className="text-xs text-text-muted">{c.specialization}</div>
              </div>
              <CardFooter>
                <Button variant="ghost" size="sm" asChild className="w-full">
                  <Link to="/coaches">{t("home.coaches.viewProfile")}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialsSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={t("home.testimonials.title")}
          subtitle={t("home.testimonials.subtitle")}
          titleClassName="text-2xl md:text-3xl"
        />
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((tItem) => (
            <Card key={tItem.id} className="p-8 relative">
              <div className="text-accent/30 text-6xl leading-none -mt-2">“</div>
              <CardDescription className="mt-6 text-base leading-relaxed">
                {tItem.content}
              </CardDescription>
              <div className="mt-8 flex items-center gap-4">
                <img src={tItem.image} alt={tItem.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-semibold text-text">{tItem.name}</div>
                  <div className="text-xs text-text-muted">{tItem.role}</div>
                </div>
                <div className="ml-auto flex items-center gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-xs">
                      {star <= tItem.rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function EventsSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <SectionHeading
            title={t("home.events.title")}
            subtitle={t("home.events.subtitle")}
            titleClassName="text-2xl md:text-3xl text-left"
            className="text-left"
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {events.map((e) => (
            <Card key={e.id} className="p-6">
              <Badge variant="level" className="mb-4">
                {e.type}
              </Badge>
              <CardTitle className="mb-2">{e.title}</CardTitle>
              <CardDescription className="mb-4">{e.description}</CardDescription>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Clock className="w-3 h-3" />
                <span>{e.date}</span>
              </div>
              <div className="mt-2 text-sm text-text-muted">
                <MapPin className="w-3 h-3 mr-1" /> {e.location}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ArenaSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          title={t("home.arena.title")}
          subtitle={t("home.arena.subtitle")}
          titleClassName="text-2xl md:text-3xl"
        />
        <div className="mt-12">
          <Button size="lg" asChild className="w-full">
            <Link to="/chess-arena">
              <Play className="w-5 h-5 mr-2" /> {t("home.arena.play")}
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function CtaSection() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1 }}
      className="px-6 md:px-12 py-20"
    >
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl border border-accent bg-accent/90 p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold heading text-accent-soft mb-4">
            {t("home.cta.title")}
          </h2>
          <p className="text-lg text-text mb-8 max-w-xl mx-auto">
            {t("home.cta.text")}
          </p>
          <Button size="lg" asChild className="w-full sm:w-auto">
            <Link to="/courses">{t("home.cta.button")}</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
