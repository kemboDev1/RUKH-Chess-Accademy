import { Link } from "react-router-dom";
import { ArrowLeft, Crown } from "lucide-react";
import { useT } from "@/lib/useT";

export function NotFoundPage() {
  const { t } = useT();
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center pt-20">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10 text-gold">
        <Crown className="h-8 w-8" />
      </div>
      <div className="font-mono text-6xl font-bold gold-gradient-text">404</div>
      <h1 className="mt-3 font-serif text-3xl font-bold text-text">
        Sahifa topilmadi
      </h1>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3 text-sm font-semibold text-[#0b101b]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.common.backHome}
      </Link>
    </div>
  );
}
