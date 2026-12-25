import { Chess, type Move, type PieceSymbol } from "chess.js";

const PIECE_VALUE: Record<PieceSymbol, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const CENTER_SQUARES = new Set(["d4", "e4", "d5", "e5"]);
const NEAR_CENTER = new Set(["c3", "d3", "e3", "f3", "c4", "f4", "c5", "f5", "c6", "d6", "e6", "f6"]);

function evaluateBoard(game: Chess): number {
  if (game.isCheckmate()) {
    return game.turn() === "w" ? -99999 : 99999;
  }
  if (game.isDraw() || game.isStalemate()) return 0;

  let score = 0;
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = board[r][c];
      if (!sq) continue;
      let val = PIECE_VALUE[sq.type];
      if (sq.type === "p" || sq.type === "n" || sq.type === "b") {
        if (CENTER_SQUARES.has(sq.square)) val += 22;
        else if (NEAR_CENTER.has(sq.square)) val += 10;
      }
      if (sq.type === "p") {
        val += sq.color === "w" ? (6 - r) * 8 : (r - 1) * 8;
      }
      score += sq.color === "w" ? val : -val;
    }
  }
  return score;
}

function minimax(
  game: Chess,
  depth: number,
  alpha: number,
  beta: number,
  isMaximizing: boolean
): number {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game);
  }

  const moves = game.moves({ verbose: true });
  // Order captures first for better pruning
  moves.sort((a, b) => (b.captured ? PIECE_VALUE[b.captured] : 0) - (a.captured ? PIECE_VALUE[a.captured] : 0));

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const m of moves) {
      game.move(m);
      const val = minimax(game, depth - 1, alpha, beta, false);
      game.undo();
      if (val > maxEval) maxEval = val;
      if (val > alpha) alpha = val;
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of moves) {
      game.move(m);
      const val = minimax(game, depth - 1, alpha, beta, true);
      game.undo();
      if (val < minEval) minEval = val;
      if (val < beta) beta = val;
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export type AIDifficulty = "easy" | "medium" | "hard";

export function chooseBestMove(game: Chess, difficulty: AIDifficulty): Move | null {
  const moves = game.moves({ verbose: true });
  if (moves.length === 0) return null;

  if (difficulty === "easy") {
    const captures = moves.filter((m) => m.captured);
    if (captures.length > 0 && Math.random() < 0.45) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const maximizing = game.turn() === "w";
  const depth = difficulty === "hard" ? 2 : 1;
  let bestMoves: Move[] = [];
  let bestScore = maximizing ? -Infinity : Infinity;

  for (const m of moves) {
    game.move(m);
    const score = minimax(game, depth - 1, -Infinity, Infinity, !maximizing);
    game.undo();

    if (maximizing) {
      if (score > bestScore + 1) {
        bestScore = score;
        bestMoves = [m];
      } else if (Math.abs(score - bestScore) <= 1) {
        bestMoves.push(m);
      }
    } else {
      if (score < bestScore - 1) {
        bestScore = score;
        bestMoves = [m];
      } else if (Math.abs(score - bestScore) <= 1) {
        bestMoves.push(m);
      }
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)] ?? moves[0];
}

export const PIECE_GLYPHS: Record<string, string> = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
};

export function getCapturedPieces(game: Chess): {
  whiteCaptured: PieceSymbol[];
  blackCaptured: PieceSymbol[];
  advantage: number;
} {
  const initial: Record<PieceSymbol, number> = { p: 8, n: 2, b: 2, r: 2, q: 1, k: 1 };
  const wCount: Record<PieceSymbol, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
  const bCount: Record<PieceSymbol, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };

  for (const row of game.board()) {
    for (const sq of row) {
      if (!sq) continue;
      if (sq.color === "w") wCount[sq.type]++;
      else bCount[sq.type]++;
    }
  }

  const order: PieceSymbol[] = ["q", "r", "b", "n", "p"];
  const whiteCaptured: PieceSymbol[] = [];
  const blackCaptured: PieceSymbol[] = [];

  for (const p of order) {
    for (let i = 0; i < initial[p] - bCount[p]; i++) whiteCaptured.push(p);
    for (let i = 0; i < initial[p] - wCount[p]; i++) blackCaptured.push(p);
  }

  const matVal: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const wScore = whiteCaptured.reduce((acc, p) => acc + matVal[p], 0);
  const bScore = blackCaptured.reduce((acc, p) => acc + matVal[p], 0);

  return { whiteCaptured, blackCaptured, advantage: wScore - bScore };
}
