import * as React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Mail, Clock, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Modal";
import { SectionHeading, SectionContainer } from "@/components/ui/SectionHeading";
import { coaches } from "@/data/coaches";

export function CoachesPage() {
  const { t } = useTranslation();
  const [selected, setSelected] = React.useState<typeof coaches[0] | null>(null);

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
              {t("common.coaches")}
            </span>
          </div>
          <SectionHeading
            title={t("coaches.title")}
            titleClassName="text-4xl md:text-5xl"
            className="mb-4"
          />
          <p className="text-lg text-text-muted leading-relaxed">
            {t("coaches.subtitle")}
          </p>
        </div>
      </motion.div>

      <SectionContainer padding="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 md:px-12"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {coaches.map((c) => (
                <CoachCard key={c.id} coach={c} onSelect={setSelected} />
              ))}
            </div>
          </div>
        </motion.div>
      </SectionContainer>

      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        position="right"
      >
        <CoachDetail coach={selected!} />
      </Drawer>
    </section>
  );
}

function CoachCard({
  coach,
  onSelect,
}: {
  coach: (typeof coaches)[0];
  onSelect: (coach: typeof coaches[0]) => void;
}) {
  const { t } = useTranslation();
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow group cursor-pointer">
      <div className="relative mb-4">
        <img
          src={coach.image}
          alt={coach.name}
          className="w-full h-48 object-cover rounded-xl bg-surface group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 text-xs text-accent-soft">
            <Star className="w-3 h-3 fill-yellow-400" />
            {coach.rating}
          </div>
        </div>
      </div>
      <div className="mb-1">
        <h3 className="text-lg font-bold heading text-text">{coach.name}</h3>
        <div className="text-accent font-medium text-sm">{coach.title}</div>
      </div>
      <div className="text-xs text-text-muted mb-4">{coach.specialization}</div>
      <div className="space-y-2 text-sm text-text-muted">
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3" />
          <span>{t("coaches.experience")}: {coach.experience}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-3 h-3" />
          <span>{coach.students} {t("coaches.students")}</span>
        </div>
      </div>
      <div className="mt-4">
        <Button variant="outline" size="sm" onClick={() => onSelect(coach)} className="w-full">
          {t("coaches.viewProfile")}
        </Button>
      </div>
    </Card>
  );
}

function CoachDetail({ coach }: { coach: typeof coaches[0] }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <img src={coach.image} alt={coach.name} className="w-16 h-16 rounded-full object-cover" />
        <div>
          <h3 className="text-xl font-bold heading text-text">{coach.name}</h3>
          <div className="text-accent font-medium text-sm">{coach.title}</div>
        </div>
      </div>
      <div className="border-t border-border pt-6">
        <h4 className="text-sm font-semibold text-text mb-3 uppercase tracking-wider">
          {t("coaches.bio")}
        </h4>
        <p className="text-text-muted leading-relaxed">{coach.bio}</p>
      </div>
      <div className="border-t border-border pt-6">
        <h4 className="text-sm font-semibold text-text mb-3 uppercase tracking-wider">
          {t("coaches.specialties")}
        </h4>
        <div className="flex flex-wrap gap-2">
          {coach.specialties.map((s) => (
            <Badge key={s} variant="accent">
              {s}
            </Badge>
          ))}
        </div>
      </div>
      <div className="border-t border-border pt-6 flex items-center justify-between text-sm text-text-muted">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          <span>{coach.social.chess ? "Chess.com profile" : "Contact"}</span>
        </div>
        {coach.social.chess && (
          <a
            href={coach.social.chess}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-accent hover:underline"
          >
            View profile
          </a>
        )}
      </div>
    </div>
  );
}
