import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Users, Trophy, Check, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { SectionHeading, SectionContainer } from "@/components/ui/SectionHeading";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 md:px-12 pt-16 pb-24"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent uppercase tracking-wider">
              {t("common.about")}
            </span>
          </div>
          <SectionHeading
            title={t("about.title")}
            titleClassName="text-4xl md:text-5xl"
            className="mb-8"
          />
          <p className="text-lg text-text-muted leading-relaxed mb-10">
            {t("about.intro.text")}
          </p>
        </div>
      </motion.div>

      <SectionContainer padding="lg">
        <MissionVision />
        <Philosophy />
        <Methodology />
        <Values />
        <Environment />
        <Journey />
        <Achievements />
        <Cta />
      </SectionContainer>
    </section>
  );
}

function MissionVision() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">
          <Card className="p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-accent" />
              <CardTitle className="text-lg">{t("about.mission.title")}</CardTitle>
            </div>
            <CardDescription>{t("about.mission.text")}</CardDescription>
          </Card>
          <Card className="p-8 h-full">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-6 h-6 text-accent" />
              <CardTitle className="text-lg">{t("about.vision.title")}</CardTitle>
            </div>
            <CardDescription>{t("about.vision.text")}</CardDescription>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

function Philosophy() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title={t("about.philosophy.title")}
          titleClassName="text-3xl"
          className="mb-8 text-center"
        />
        <p className="text-lg text-text-muted leading-relaxed text-center mb-12">
          {t("about.philosophy.text")}
        </p>
      </div>
    </motion.div>
  );
}

function Methodology() {
  const { t } = useTranslation();
  const steps = [
    { title: t("about.methodology.steps.0.title"), text: t("about.methodology.steps.0.text"), icon: <Users className="w-5 h-5" /> },
    { title: t("about.methodology.steps.1.title"), text: t("about.methodology.steps.1.text"), icon: <Clock className="w-5 h-5" /> },
    { title: t("about.methodology.steps.2.title"), text: t("about.methodology.steps.2.text"), icon: <Check className="w-5 h-5" /> },
    { title: t("about.methodology.steps.3.title"), text: t("about.methodology.steps.3.text"), icon: <Trophy className="w-5 h-5" /> },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={t("about.methodology.title")}
          titleClassName="text-3xl"
          className="mb-12 text-center"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <Card key={i} className="p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-accent-soft/10 flex items-center justify-center text-accent">
                  {step.icon}
                </div>
                <span className="font-semibold text-text">{step.title}</span>
              </div>
              <CardDescription>{step.text}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Values() {
  const { t } = useTranslation();
  const items = [
    { title: t("about.values.items.0.title"), text: t("about.values.items.0.text") },
    { title: t("about.values.items.1.title"), text: t("about.values.items.1.text") },
    { title: t("about.values.items.2.title"), text: t("about.values.items.2.text") },
    { title: t("about.values.items.3.title"), text: t("about.values.items.3.text") },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={t("about.values.title")}
          titleClassName="text-3xl"
          className="mb-12 text-center"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((v, i) => (
            <Card key={i} className="p-6 flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-lg bg-accent-soft/10 flex items-center justify-center text-accent shrink-0">
                <span className="text-lg">◆</span>
              </div>
              <div>
                <CardTitle className="text-base mb-1">{v.title}</CardTitle>
                <CardDescription>{v.text}</CardDescription>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Environment() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title={t("about.environment.title")}
          titleClassName="text-3xl"
          className="mb-8 text-center"
        />
        <p className="text-lg text-text-muted leading-relaxed text-center">
          {t("about.environment.text")}
        </p>
      </div>
    </motion.div>
  );
}

function Journey() {
  const { t } = useTranslation();
  const steps = [
    { title: t("about.journey.steps.0.title"), text: t("about.journey.steps.0.text") },
    { title: t("about.journey.steps.1.title"), text: t("about.journey.steps.1.text") },
    { title: t("about.journey.steps.2.title"), text: t("about.journey.steps.2.text") },
    { title: t("about.journey.steps.3.title"), text: t("about.journey.steps.3.text") },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16 border-y border-border"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={t("about.journey.title")}
          titleClassName="text-3xl"
          className="mb-12 text-center"
        />
        <div className="relative">
          <div className="absolute inset-0 w-0.5 bg-accent-soft left-[30px] top-12" />
          {steps.map((step, i) => (
            <div key={i} className="relative mb-12 pl-16 last:mb-0">
              <div className="absolute left-0 top-2 w-5 h-5 rounded-full bg-accent border-2 border-accent z-10" />
              <Card className="p-6">
                <CardTitle className="text-base mb-1">{step.title}</CardTitle>
                <CardDescription>{step.text}</CardDescription>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Achievements() {
  const { t } = useTranslation();
  const items = [
    { title: t("about.achievements.items.0.title"), text: t("about.achievements.items.0.text") },
    { title: t("about.achievements.items.1.title"), text: t("about.achievements.items.1.text") },
    { title: t("about.achievements.items.2.title"), text: t("about.achievements.items.2.text") },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-16"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h3 className="text-xl font-bold heading text-text mb-2">
            {t("about.achievements.title")}
          </h3>
          <p className="text-sm text-text-muted">{t("about.achievements.subtitle")}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <Card key={i} className="p-6 text-center">
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <CardDescription>{item.text}</CardDescription>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-xs text-text-subtle italic">
          {t("about.achievements.note")}
        </p>
      </div>
    </motion.div>
  );
}

function Cta() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 md:px-12 py-20"
    >
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-accent bg-accent/90 p-10 md:p-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold heading text-accent-soft mb-4">
            {t("about.cta.title")}
          </h3>
          <p className="text-lg text-text mb-8 max-w-md mx-auto">
            {t("about.cta.text")}
          </p>
          <Button size="lg" asChild className="w-full sm:w-auto">
            <Link to="/courses">{t("about.cta.button")}</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
