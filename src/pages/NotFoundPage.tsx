import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Crown } from "lucide-react";

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-block p-4 rounded-full bg-accent-soft/10 mb-8"
      >
        <Crown className="w-16 h-16 text-accent" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl font-bold heading text-text mb-4"
      >
        404
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg text-text-muted mb-10"
      >
        {t("common.noResults")}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4"
      >
        <Link to="/">
          <Button>{t("common.home")}</Button>
        </Link>
      </motion.div>
    </section>
  );
}
