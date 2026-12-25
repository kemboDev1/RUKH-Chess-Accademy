import * as React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useChessGame } from "@/features/chess/useChessGame";
import { ChessBoard } from "@/features/chess/ChessBoard";
import { ChessGameControls } from "@/features/chess/ChessGameControls";
import { ChessMoveHistory } from "@/features/chess/ChessMoveHistory";
import { CapturedPieces } from "@/features/chess/CapturedPieces";
import { PlayerPanel, GameStatus } from "@/features/chess/PlayerPanel";

const PROMO_PIECES: { symbol: string; label: string; display: string }[] = [
  { symbol: "q", label: "Queen", display: "♕" },
  { symbol: "r", label: "Rook", display: "♖" },
  { symbol: "b", label: "Bishop", display: "♗" },
  { symbol: "n", label: "Knight", display: "♘" },
];

export function ChessArenaPage() {
  const { t } = useTranslation();
  const {
    fen,
    turn,
    status,
    statusMessage,
    isGameOver,
    winner,
    history,
    captured,
    orientation,
    handleMove,
    handleUndo,
    handleReset,
    handleFlip,
  } = useChessGame();

  const [promotion, setPromotion] = React.useState<{ from: string; to: string } | null>(null);

  const handlePromotionSelect = (symbol: string) => {
    if (!promotion) return;
    handleMove(promotion.from, promotion.to, symbol as any);
    setPromotion(null);
  };

  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 md:px-12 pt-16 pb-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent uppercase tracking-wider">
              {t("common.chess")}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold heading text-text mb-2">
            {t("chess.title")}
          </h1>
          <p className="text-lg text-text-muted mb-10">
            {t("chess.subtitle")}
          </p>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
                <PlayerPanel turn={turn} />
                <GameStatus
                  status={status}
                  statusMessage={statusMessage}
                  isGameOver={isGameOver}
                  winner={winner}
                />
                <ChessBoard
                  fen={fen}
                  orientation={orientation}
                  onMove={handleMove}
                  onPromotion={(from, to) => setPromotion({ from, to })}
                  disabled={isGameOver}
                />
                <ChessGameControls
                  onUndo={handleUndo}
                  onReset={handleReset}
                  onFlip={handleFlip}
                  disabled={isGameOver}
                />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold heading text-text">{t("chess.moveHistory")}</h3>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    {t("chess.newGame")}
                  </Button>
                </div>
                <ChessMoveHistory history={history} />
              </div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
                <h3 className="text-lg font-bold heading text-text mb-4">
                  {t("chess.captured")}
                </h3>
                <CapturedPieces captured={captured} />
              </div>
            </div>
          </div>

          {promotion && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={() => setPromotion(null)}
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 rounded-2xl bg-card border border-border p-6 shadow-2xl w-full max-w-xs"
              >
                <h3 className="text-lg font-bold heading text-text mb-4 text-center">
                  {t("chess.promotion")}
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {PROMO_PIECES.map((p) => (
                    <Button
                      key={p.symbol}
                      variant="outline"
                      size="sm"
                      onClick={() => handlePromotionSelect(p.symbol)}
                    >
                      <span className="text-2xl mr-2">{p.display}</span>
                      {p.label}
                    </Button>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
