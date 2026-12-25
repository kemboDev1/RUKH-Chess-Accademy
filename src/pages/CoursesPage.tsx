import * as React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Users, BookOpen, Medal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading, SectionContainer } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/Skeleton";
import { programs } from "@/data/programs";

type Level = "all" | "beginner" | "intermediate" | "advanced" | "professional";

const LEVELS: { id: Level; label: string }[] = [
  { id: "all", label: "courses.filterAll" },
  { id: "beginner", label: "courses.filterBeginner" },
  { id: "intermediate", label: "courses.filterIntermediate" },
  { id: "advanced", label: "courses.filterAdvanced" },
  { id: "professional", label: "courses.filterProfessional" },
];

export function CoursesPage() {
  const { t } = useTranslation();
  const [level, setLevel] = React.useState<Level>("all");

  const filtered = programs.filter(
    (p) => level === "all" || p.level === level
  );

  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 md:px-12 pt-16 pb-24"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent uppercase tracking-wider">
              {t("common.courses")}
            </span>
          </div>
          <SectionHeading
            title={t("courses.title")}
            titleClassName="text-4xl md:text-5xl"
            className="mb-4"
          />
          <p className="text-lg text-text-muted leading-relaxed">
            {t("courses.subtitle")}
          </p>
        </div>
      </motion.div>

      <SectionContainer padding="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 md:px-12 mb-12"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-2">
              {LEVELS.map((l) => (
                <Button
                  key={l.id}
                  variant={level === l.id ? "default" : "outline"}
                  onClick={() => setLevel(l.id)}
                  className="text-sm whitespace-nowrap"
                >
                  {t(l.label)}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {filtered.length === 0 ? (
          <EmptyState
            title={t("courses.noCourses")}
            icon={<BookOpen className="w-10 h-10 opacity-50" />}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 md:px-12"
          >
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <ProgramCard key={p.id} program={p} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </SectionContainer>
    </section>
  );
}

function ProgramCard({ program }: { program: typeof programs[0] }) {
  const { t } = useTranslation();
  const levelLabels: Record<string, string> = {
    beginner: t("courses.filterBeginner"),
    intermediate: t("courses.filterIntermediate"),
    advanced: t("courses.filterAdvanced"),
    professional: t("courses.filterProfessional"),
  };
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow group">
      <div className="flex items-center justify-between mb-4">
        <Badge variant="level">{levelLabels[program.level]}</Badge>
        <span className="text-xs font-medium text-accent">{program.price}</span>
      </div>
      <CardTitle className="mb-2">{program.title}</CardTitle>
      <CardDescription className="mb-4">{program.shortDescription}</CardDescription>
      <CardContent className="pt-4">
        <div className="space-y-3 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            <span>{t("courses.duration")}: {program.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-3 h-3" />
            <span>{t("courses.age")}: {program.ageGroup}</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-3 h-3" />
            <span>{t("courses.lessons")}: {program.lessons}</span>
          </div>
        </div>
        <div className="mt-6">
          <h4 className="text-xs font-semibold text-text mb-2 uppercase tracking-wider">
            {t("courses.outcomes")}
          </h4>
          <ul className="space-y-1 text-sm text-text-muted">
            {program.outcomes.map((o, i) => (
              <li key={i} className="flex items-center gap-2 pl-2">
                <Medal className="w-3 h-3 text-accent shrink-0" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <div className="mt-6 pt-6 border-t border-border">
        <Button variant="outline" size="sm" asChild className="w-full">
          <Link to={`/courses/${program.slug}`}>{t("courses.details")}</Link>
        </Button>
      </div>
    </Card>
  );
}
