import { useTranslation } from "react-i18next";

interface PlayerPanelProps {
  turn: "w" | "b";
}

const PLAYER_LABELS: Record<string, { white: string; black: string }> = {
  en: { white: "chess.white", black: "chess.black" },
  ru: { white: "chess.white", black: "chess.black" },
  uz: { white: "chess.white", black: "chess.black" },
};

export function PlayerPanel({ turn }: PlayerPanelProps) {
  const { t, i18n } = useTranslation();
  const labels = PLAYER_LABELS[i18n.language as keyof typeof PLAYER_LABELS] || PLAYER_LABELS.en;
  const isWhiteTurn = turn === "w";

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 text-sm">
        <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-soft font-bold text-xs shadow-sm">
          ♔
        </span>
        <div>
          <div className="font-semibold text-text">{t(labels.white)}</div>
          <div className="text-xs text-text-muted">{isWhiteTurn ? t("chess.yourTurn") : ""}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <div>
          <div className="font-semibold text-text">{t(labels.black)}</div>
          <div className="text-xs text-text-muted">
            {!isWhiteTurn ? t("chess.yourTurn") : ""}
          </div>
        </div>
        <span className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-text font-bold text-xs">
          ♚
        </span>
      </div>
    </div>
  );
}

interface GameStatusProps {
  status: string;
  statusMessage: string;
  isGameOver: boolean;
  winner: string | null;
}

export function GameStatus({
  status,
  statusMessage,
  isGameOver,
  winner,
}: GameStatusProps) {
  const { t } = useTranslation();
  const message = t(statusMessage);
  const isCheck = status === "check";
  const isOver = isGameOver;

  return (
    <div className={`rounded-lg px-4 py-3 flex items-center gap-3 font-medium text-sm border ${
      isOver
        ? winner === "w"
          ? "border-success bg-success/10 text-success"
          : winner === "b"
            ? "border-error bg-error/10 text-error"
            : "border-warning bg-warning/10 text-warning"
        : isCheck
          ? "border-accent bg-accent/10 text-accent"
          : "border-border-soft bg-surface text-text-muted"
    }`}>
      {isOver ? (
        winner === "w"
          ? <span className="font-bold">{t("chess.whiteWins")}</span>
          : winner === "b"
            ? <span className="font-bold">{t("chess.blackWins")}</span>
            : <span>{t("chess.draw")}</span>
        ) : (
          <>
            <span className="font-bold">{message}</span>
            {isCheck && <span>— {t("chess.turn")}</span>}
          </>
        )}
    </div>
  );
}
