import { useTranslation } from "react-i18next";

interface MoveEntry {
  moveNumber: number;
  white: string | null;
  black: string | null;
}

interface ChessMoveHistoryProps {
  history: MoveEntry[];
}

export function ChessMoveHistory({ history }: ChessMoveHistoryProps) {
  const { t } = useTranslation();
  return (
    <div className="flex-1 min-h-[200px] overflow-y-auto border border-border rounded-lg p-3 bg-surface">
      <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-text-muted uppercase tracking-wider">
        <span>{t("chess.moveHistory")}</span>
      </div>
      {history.length === 0 ? (
        <div className="text-xs text-text-muted text-center py-4">
          {t("common.noResults")}
        </div>
      ) : (
        <div className="space-y-2">
          {history.map((entry) => (
            <div key={entry.moveNumber} className="flex items-start gap-3 text-xs">
              <span className="text-text-subtle w-4">
                {entry.moveNumber}.
              </span>
              <span className="text-text font-mono">{entry.white}</span>
              {entry.black ? (
                <>
                  <span className="text-text-muted">...</span>
                  <span className="text-text font-mono">{entry.black}</span>
                </>
              ) : (
                <span className="text-text-subtle">...</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
