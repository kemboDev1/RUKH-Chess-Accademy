import { useTranslation } from "react-i18next";

const PIECE_SYMBOLS: Record<string, string> = {
  pawn: "♟",
  rook: "♜",
  knight: "♞",
  bishop: "♝",
  queen: "♛",
  king: "♚",
};

interface CapturedPiecesProps {
  captured: { white: string[]; black: string[] };
}

export function CapturedPieces({ captured }: CapturedPiecesProps) {
  const { t } = useTranslation();
  return (
    <div className="flex items-start justify-between gap-4 text-xs">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-text-muted font-medium">{t("chess.captured")}</span>
          <span className="text-text-subtle text-[10px]">(White)</span>
        </div>
        <div className="flex gap-1 flex-wrap">
          {captured.white.map((p, i) => (
            <span key={i} className="text-text">{PIECE_SYMBOLS[p] || p}</span>
          ))}
          {captured.white.length === 0 && <span className="text-text-subtle">—</span>}
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1 text-right">
          <span className="text-text-muted font-medium">{t("chess.captured")}</span>
          <span className="text-text-subtle text-[10px]">(Black)</span>
        </div>
        <div className="flex gap-1 flex-wrap justify-end">
          {captured.black.map((p, i) => (
            <span key={i} className="text-text">{PIECE_SYMBOLS[p] || p}</span>
          ))}
          {captured.black.length === 0 && <span className="text-text-subtle">—</span>}
        </div>
      </div>
    </div>
  );
}
