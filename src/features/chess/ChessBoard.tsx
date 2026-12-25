import * as React from "react";
import { Chessboard } from "react-chessboard";

export interface ChessBoardProps {
  fen: string;
  orientation: "white" | "black";
  onMove: (source: string, target: string, promotion?: string) => boolean;
  onPromotion: (from: string, to: string) => void;
  disabled?: boolean;
}

export function ChessBoard({
  fen,
  orientation,
  onMove,
  onPromotion,
  disabled = false,
}: ChessBoardProps) {
  const handlePieceDrop = React.useCallback(
    ({ sourceSquare, targetSquare, piece }: { sourceSquare: string; targetSquare: string | null; piece: { pieceType: string; position: string } }) => {
      if (!targetSquare) return false;
      const isPawn = piece.pieceType.toLowerCase() === "p";
      const isPromotionRank =
        (isPawn && piece.pieceType === "P" && targetSquare[1] === "8") ||
        (isPawn && piece.pieceType === "p" && targetSquare[1] === "1");
      if (isPromotionRank) {
        onPromotion(sourceSquare, targetSquare);
        return false;
      }
      return onMove(sourceSquare, targetSquare);
    },
    [onMove, onPromotion]
  );

  return (
    <div className="rounded-xl border border-border bg-card shadow-lg p-1">
      <Chessboard
        options={{
          position: fen,
          boardOrientation: orientation,
          onPieceDrop: handlePieceDrop,
          allowDragging: !disabled,
        }}
      />
    </div>
  );
}
