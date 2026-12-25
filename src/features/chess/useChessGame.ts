import { Chess } from "chess.js";
import { useState, useCallback, useMemo } from "react";

export interface UseChessGameReturn {
  fen: string;
  turn: "w" | "b";
  status: string;
  statusMessage: string;
  isGameOver: boolean;
  winner: "w" | "b" | null;
  history: MoveEntry[];
  captured: { white: string[]; black: string[] };
  orientation: "white" | "black";
  setOrientation: (o: "white" | "black") => void;
  handleMove: (source: string, target: string, promotion?: string) => boolean;
  handleUndo: () => void;
  handleReset: () => void;
  handleFlip: () => void;
}

export interface MoveEntry {
  moveNumber: number;
  white: string | null;
  black: string | null;
}

const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

const PIECE_MAP: Record<string, string> = {
  p: "pawn",
  r: "rook",
  n: "knight",
  b: "bishop",
  q: "queen",
  k: "king",
};

export function useChessGame(): UseChessGameReturn {
  const [game] = useState(() => new Chess(INITIAL_FEN));
  const [orientation, setOrientation] = useState<"white" | "black">("white");

  const fen = game.fen();
  const turn = game.turn() as "w" | "b";

  const status = useMemo(() => {
    if (game.isCheckmate()) {
      const winner = turn === "w" ? "b" : "w";
      return {
        status: "checkmate",
        message: winner === "w" ? "chess.whiteWins" : "chess.blackWins",
        isGameOver: true,
        winner: winner as "w" | "b",
      };
    }
    if (game.isStalemate()) {
      return { status: "stalemate", message: "chess.stalemate", isGameOver: true, winner: null };
    }
    if (game.isDraw()) {
      return { status: "draw", message: "chess.draw", isGameOver: true, winner: null };
    }
    if (game.inCheck()) {
      return { status: "check", message: "chess.check", isGameOver: false, winner: null };
    }
    return { status: "playing", message: "chess.playing", isGameOver: false, winner: null };
  }, [game, turn]);

  const historyRaw = game.history({ verbose: true }) as {
    color: "w" | "b";
    san: string;
    captured?: string;
  }[];

  const history = useMemo(() => {
    const entries: MoveEntry[] = [];
    let current: MoveEntry | null = null;
    for (const m of historyRaw) {
      if (m.color === "w") {
        current = { moveNumber: Math.floor(entries.length / 2) + 1, white: m.san, black: null };
        entries.push(current);
      } else if (current) {
        current.black = m.san;
        current = null;
      }
    }
    return entries;
  }, [historyRaw]);

  const captured = useMemo(() => {
    const white: string[] = [];
    const black: string[] = [];
    for (const m of historyRaw) {
      if (m.captured) {
        if (m.color === "w") black.push(PIECE_MAP[m.captured] || m.captured);
        else white.push(PIECE_MAP[m.captured] || m.captured);
      }
    }
    return { white, black };
  }, [historyRaw]);

  const handleMove = useCallback(
    (source: string, target: string, promotion?: string): boolean => {
      try {
        const result = game.move({ from: source, to: target, promotion });
        return result !== null;
      } catch {
        return false;
      }
    },
    [game]
  );

  const handleUndo = useCallback(() => {
    game.undo();
  }, [game]);

  const handleReset = useCallback(() => {
    game.reset();
  }, [game]);

  const handleFlip = useCallback(() => {
    setOrientation((o) => (o === "white" ? "black" : "white"));
  }, []);

  return {
    fen,
    turn,
    status: status.status,
    statusMessage: status.message,
    isGameOver: status.isGameOver,
    winner: status.winner,
    history,
    captured,
    orientation,
    setOrientation,
    handleMove,
    handleUndo,
    handleReset,
    handleFlip,
  };
}
