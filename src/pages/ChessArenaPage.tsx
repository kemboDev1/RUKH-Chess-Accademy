import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Check,
  Clock,
  Copy,
  Crown,
  Flag,
  Handshake,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Snowflake,
  TrendingUp,
  Trophy,
  Undo2,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useT } from "@/lib/useT";
import { useUIStore } from "@/store/ui";
import { playChessSound } from "@/lib/chessAudio";
import {
  chooseBestMove,
  getCapturedPieces,
  PIECE_GLYPHS,
  type AIDifficulty,
} from "@/lib/chessAI";
import type { BoardTheme } from "@/types";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

const AI_ELO: Record<AIDifficulty, number> = {
  easy: 800,
  medium: 1350,
  hard: 1800,
};

type TimePreset = "unlimited" | "3+2" | "5+0" | "10+0";
const TIME_PRESETS: Record<TimePreset, { base: number; inc: number; label: string }> = {
  unlimited: { base: 0, inc: 0, label: "∞" },
  "3+2": { base: 180, inc: 2, label: "3+2" },
  "5+0": { base: 300, inc: 0, label: "5+0" },
  "10+0": { base: 600, inc: 0, label: "10+0" },
};

const BOARD_PALETTES: Record<
  BoardTheme,
  { light: string; dark: string; frame: string; coordLight: string; coordDark: string }
> = {
  winter: {
    light: "#dce8f6",
    dark: "#2d4b73",
    frame: "border-ice/40 bg-[#121e31]",
    coordLight: "text-[#2d4b73]/75",
    coordDark: "text-[#dce8f6]/75",
  },
  classic: {
    light: "#f0d9b5",
    dark: "#a67549",
    frame: "border-amber-700/50 bg-[#2c1d12]",
    coordLight: "text-[#8b5e34]/80",
    coordDark: "text-[#f0d9b5]/80",
  },
  emerald: {
    light: "#eaefd9",
    dark: "#4f7a59",
    frame: "border-emerald-700/50 bg-[#132419]",
    coordLight: "text-[#4f7a59]/80",
    coordDark: "text-[#eaefd9]/80",
  },
};

function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function ChessArenaPage() {
  const { t } = useT();
  const {
    soundEnabled,
    toggleSound,
    boardTheme,
    setBoardTheme,
    playerElo,
    wins,
    draws,
    losses,
    eloHistory,
    recordGameResult,
  } = useUIStore();

  const gameRef = useRef(new Chess());
  const eloRecordedRef = useRef(false);

  const [fen, setFen] = useState(gameRef.current.fen());
  const [mode, setMode] = useState<"ai" | "friend">("ai");
  const [difficulty, setDifficulty] = useState<AIDifficulty>("medium");
  const [timePreset, setTimePreset] = useState<TimePreset>("5+0");
  const [whiteTime, setWhiteTime] = useState(TIME_PRESETS["5+0"].base);
  const [blackTime, setBlackTime] = useState(TIME_PRESETS["5+0"].base);

  const [flipped, setFlipped] = useState(false);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<Square[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [hintMove, setHintMove] = useState<{ from: Square; to: Square } | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  // Game outcome extras: resign, agreed draw, timeout, ELO delta
  const [manualOutcome, setManualOutcome] = useState<{
    kind: "resign" | "draw" | "timeout";
    winner: "w" | "b" | null;
    reason: string;
  } | null>(null);
  const [confirmResign, setConfirmResign] = useState(false);
  const [drawOfferPending, setDrawOfferPending] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [eloDelta, setEloDelta] = useState<number | null>(null);
  const [pgnCopied, setPgnCopied] = useState(false);

  const game = gameRef.current;
  const isCheck = game.isCheck();
  const isCheckmate = game.isCheckmate();
  const isStalemate = game.isStalemate();
  const isGameOver = Boolean(manualOutcome) || game.isGameOver();
  const turn = game.turn();

  const captured = useMemo(() => getCapturedPieces(game), [fen]);
  const palette = BOARD_PALETTES[boardTheme];

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  }, []);

  const syncState = useCallback(() => {
    setFen(gameRef.current.fen());
    setHistory(gameRef.current.history());
  }, []);

  const finalizeElo = useCallback(
    (resultForWhite: 1 | 0.5 | 0) => {
      if (mode !== "ai" || eloRecordedRef.current) return;
      eloRecordedRef.current = true;
      const delta = recordGameResult(AI_ELO[difficulty], resultForWhite);
      setEloDelta(delta);
    },
    [mode, difficulty, recordGameResult]
  );

  // Record ELO on natural chess.js game end
  useEffect(() => {
    if (!game.isGameOver() || eloRecordedRef.current) return;
    if (game.isCheckmate()) {
      finalizeElo(turn === "w" ? 0 : 1);
    } else {
      finalizeElo(0.5);
    }
  }, [fen, game, turn, finalizeElo]);

  // Live Clock Tick
  useEffect(() => {
    if (timePreset === "unlimited" || isGameOver || history.length === 0) return;
    const id = window.setInterval(() => {
      if (turn === "w") {
        setWhiteTime((prev) => {
          if (prev <= 1) {
            if (soundEnabled) playChessSound("gameover");
            setManualOutcome({ kind: "timeout", winner: "b", reason: t.arena.timeOut });
            finalizeElo(0);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setBlackTime((prev) => {
          if (prev <= 1) {
            if (soundEnabled) playChessSound("gameover");
            setManualOutcome({ kind: "timeout", winner: "w", reason: t.arena.timeOut });
            finalizeElo(1);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [timePreset, isGameOver, history.length, turn, soundEnabled, t.arena.timeOut, finalizeElo]);

  const triggerSoundForMove = useCallback(
    (flags: string, capturedPiece?: string) => {
      if (!soundEnabled) return;
      const g = gameRef.current;
      if (g.isGameOver()) playChessSound("gameover");
      else if (g.isCheck()) playChessSound("check");
      else if (flags.includes("k") || flags.includes("q")) playChessSound("castle");
      else if (capturedPiece) playChessSound("capture");
      else playChessSound("move");
    },
    [soundEnabled]
  );

  // Trigger AI move
  useEffect(() => {
    if (mode !== "ai" || turn !== "b" || isGameOver) return;
    setAiThinking(true);
    const timer = window.setTimeout(() => {
      const move = chooseBestMove(gameRef.current, difficulty);
      if (move) {
        const res = gameRef.current.move(move);
        if (res) {
          if (timePreset !== "unlimited" && TIME_PRESETS[timePreset].inc > 0) {
            setBlackTime((p) => p + TIME_PRESETS[timePreset].inc);
          }
          setLastMove({ from: res.from, to: res.to });
          setHintMove(null);
          triggerSoundForMove(res.flags, res.captured);
          syncState();
        }
      }
      setAiThinking(false);
    }, difficulty === "hard" ? 480 : 340);

    return () => window.clearTimeout(timer);
  }, [mode, turn, fen, difficulty, isGameOver, timePreset, triggerSoundForMove, syncState]);

  const handleSquareClick = (sq: Square) => {
    if (isGameOver || aiThinking || drawOfferPending) return;
    if (mode === "ai" && turn === "b") return;

    if (selectedSquare && legalTargets.includes(sq)) {
      const res = gameRef.current.move({
        from: selectedSquare,
        to: sq,
        promotion: "q",
      });
      if (res) {
        if (timePreset !== "unlimited" && TIME_PRESETS[timePreset].inc > 0) {
          if (res.color === "w") setWhiteTime((p) => p + TIME_PRESETS[timePreset].inc);
          else setBlackTime((p) => p + TIME_PRESETS[timePreset].inc);
        }
        setLastMove({ from: res.from, to: res.to });
        setSelectedSquare(null);
        setLegalTargets([]);
        setHintMove(null);
        setConfirmResign(false);
        triggerSoundForMove(res.flags, res.captured);
        syncState();
        return;
      }
    }

    const piece = gameRef.current.get(sq);
    if (piece && piece.color === turn) {
      setSelectedSquare(sq);
      const moves = gameRef.current.moves({ square: sq, verbose: true });
      setLegalTargets(moves.map((m) => m.to));
    } else {
      setSelectedSquare(null);
      setLegalTargets([]);
    }
  };

  const handleNewGame = useCallback(
    (presetOverride?: TimePreset) => {
      const p = presetOverride ?? timePreset;
      gameRef.current.reset();
      eloRecordedRef.current = false;
      setSelectedSquare(null);
      setLegalTargets([]);
      setLastMove(null);
      setHintMove(null);
      setAiThinking(false);
      setManualOutcome(null);
      setConfirmResign(false);
      setDrawOfferPending(false);
      setEloDelta(null);
      setWhiteTime(TIME_PRESETS[p].base);
      setBlackTime(TIME_PRESETS[p].base);
      syncState();
    },
    [timePreset, syncState]
  );

  const handleUndo = () => {
    if (aiThinking || isGameOver) return;
    if (mode === "ai") {
      gameRef.current.undo();
      if (gameRef.current.turn() === "b") gameRef.current.undo();
    } else {
      gameRef.current.undo();
    }
    setSelectedSquare(null);
    setLegalTargets([]);
    setHintMove(null);
    syncState();
  };

  const handleHint = () => {
    if (isGameOver || aiThinking) return;
    const best = chooseBestMove(gameRef.current, "medium");
    if (best) setHintMove({ from: best.from, to: best.to });
  };

  const handleResignConfirm = () => {
    if (isGameOver) return;
    const loser = mode === "ai" ? "w" : turn;
    const winner = loser === "w" ? "b" : "w";
    if (soundEnabled) playChessSound("gameover");
    setManualOutcome({
      kind: "resign",
      winner,
      reason: loser === "w" ? t.arena.whiteResigned : t.arena.blackResigned,
    });
    setConfirmResign(false);
    finalizeElo(winner === "w" ? 1 : 0);
  };

  const handleOfferDraw = () => {
    if (isGameOver || aiThinking || history.length < 2) return;
    if (mode === "ai") {
      // AI accepts draw if materially behind (advantage >= +2) OR roughly equal after 16 plies
      const accepts = captured.advantage >= 2 || (history.length >= 16 && Math.abs(captured.advantage) <= 1);
      if (accepts) {
        if (soundEnabled) playChessSound("gameover");
        setManualOutcome({ kind: "draw", winner: null, reason: t.arena.aiAcceptedDraw });
        finalizeElo(0.5);
      } else {
        showToast(t.arena.aiDeclinedDraw);
      }
    } else {
      setDrawOfferPending(true);
    }
  };

  const handleAcceptDraw = () => {
    if (soundEnabled) playChessSound("gameover");
    setDrawOfferPending(false);
    setManualOutcome({ kind: "draw", winner: null, reason: t.arena.drawAgreed });
  };

  const handleCopyPgn = async () => {
    try {
      await navigator.clipboard.writeText(gameRef.current.pgn() || "*");
      setPgnCopied(true);
      window.setTimeout(() => setPgnCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const displayRanks = flipped ? [...RANKS].reverse() : RANKS;
  const displayFiles = flipped ? [...FILES].reverse() : FILES;

  let kingInCheckSq: Square | null = null;
  if (isCheck) {
    for (const row of game.board()) {
      for (const cell of row) {
        if (cell && cell.type === "k" && cell.color === turn) kingInCheckSq = cell.square;
      }
    }
  }

  const movePairs: { num: number; w: string; b?: string }[] = [];
  for (let i = 0; i < history.length; i += 2) {
    movePairs.push({ num: i / 2 + 1, w: history[i], b: history[i + 1] });
  }

  // Mini SVG sparkline for ELO history
  const sparkPoints = useMemo(() => {
    const pts = eloHistory.length > 1 ? eloHistory : [playerElo, playerElo];
    const min = Math.min(...pts) - 20;
    const max = Math.max(...pts) + 20;
    const range = Math.max(40, max - min);
    return pts
      .map((val, idx) => {
        const x = (idx / (pts.length - 1)) * 100;
        const y = 30 - ((val - min) / range) * 26;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [eloHistory, playerElo]);

  const outcomeHeadline = manualOutcome
    ? manualOutcome.kind === "resign"
      ? t.arena.resigned
      : manualOutcome.kind === "timeout"
      ? t.arena.timeOut
      : t.arena.draw
    : isCheckmate
    ? t.arena.checkmate
    : isStalemate
    ? t.arena.stalemate
    : t.arena.draw;

  const outcomeWinnerText = manualOutcome
    ? manualOutcome.winner === "w"
      ? t.arena.whiteWins
      : manualOutcome.winner === "b"
      ? t.arena.blackWins
      : manualOutcome.reason
    : isCheckmate
    ? turn === "w"
      ? t.arena.blackWins
      : t.arena.whiteWins
    : "";

  const statusText = isGameOver
    ? outcomeHeadline
    : aiThinking
    ? t.arena.aiThinking
    : `${turn === "w" ? t.arena.whiteTurn : t.arena.blackTurn}${isCheck ? ` • ${t.arena.check}` : ""}`;

  const topIsBlack = !flipped;

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-ice/35 bg-ice/10 px-3 py-1 text-xs font-semibold text-ice">
              <Snowflake className="h-3.5 w-3.5" />
              {t.arena.tag}
            </div>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-text sm:text-5xl">
              {t.arena.title}
            </h1>
            <p className="mt-1.5 text-sm text-text-muted sm:text-base">
              {t.arena.subtitle}
            </p>
          </div>

          <div className="inline-flex rounded-full border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => {
                setMode("ai");
                handleNewGame();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                mode === "ai"
                  ? "bg-gradient-to-r from-[#d4af37] to-[#c49620] text-[#0b101b]"
                  : "text-text-muted hover:text-text"
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              {t.arena.modeAi}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("friend");
                handleNewGame();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                mode === "friend"
                  ? "bg-gradient-to-r from-[#d4af37] to-[#c49620] text-[#0b101b]"
                  : "text-text-muted hover:text-text"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              {t.arena.modeFriend}
            </button>
          </div>
        </div>

        {/* Toast notification */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full border border-gold/45 bg-surface px-5 py-2.5 text-xs font-semibold text-text shadow-xl backdrop-blur-md"
            >
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Board Column */}
          <div className="lg:col-span-8 flex flex-col items-center">
            {/* Top Player Strip */}
            <div className="mb-3 flex w-full max-w-[600px] items-center justify-between gap-2 rounded-2xl border border-border/80 bg-surface px-4 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-100 border border-border text-base">
                  {topIsBlack ? "♚" : "♔"}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-bold text-text">
                      {topIsBlack
                        ? mode === "ai"
                          ? t.arena.ai
                          : t.arena.player2
                        : t.arena.you}
                    </span>
                    {mode === "ai" && topIsBlack && (
                      <span className="rounded-md bg-gold/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold">
                        {AI_ELO[difficulty]}
                      </span>
                    )}
                    {mode === "ai" && !topIsBlack && (
                      <span className="rounded-md bg-ice/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ice">
                        {playerElo}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 text-sm leading-none min-h-[16px]">
                    {(topIsBlack ? captured.blackCaptured : captured.whiteCaptured).map((p, i) => (
                      <span key={i} className="text-text-muted">
                        {PIECE_GLYPHS[`${topIsBlack ? "w" : "b"}${p.toUpperCase()}`]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {timePreset !== "unlimited" && (
                  <div
                    className={`rounded-xl border px-3 py-1.5 font-mono text-sm font-bold ${
                      (topIsBlack ? turn === "b" : turn === "w") && !isGameOver
                        ? (topIsBlack ? blackTime : whiteTime) <= 20
                          ? "border-red-500/60 bg-red-500/15 text-red-400 animate-pulse"
                          : "border-gold/50 bg-gold/15 text-gold"
                        : "border-border bg-bg text-text-muted"
                    }`}
                  >
                    {formatClock(topIsBlack ? blackTime : whiteTime)}
                  </div>
                )}
              </div>
            </div>

            {/* Friend Draw Offer Banner */}
            <AnimatePresence>
              {drawOfferPending && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mb-3 flex w-full max-w-[600px] items-center justify-between gap-3 rounded-2xl border border-ice/40 bg-ice/10 px-4 py-3"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-ice">
                    <Handshake className="h-4 w-4" />
                    {t.arena.drawOffered}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleAcceptDraw}
                      className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      {t.arena.acceptDraw}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawOfferPending(false)}
                      className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text cursor-pointer"
                    >
                      {t.arena.declineDraw}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chessboard */}
            <div
              className={`relative w-full max-w-[600px] rounded-2xl border-2 p-2 sm:p-3 shadow-2xl chess-glow ${palette.frame}`}
            >
              <div className="grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-xl select-none">
                {displayRanks.map((rank, rIdx) =>
                  displayFiles.map((file, fIdx) => {
                    const sq = `${file}${rank}` as Square;
                    const isDark = (rIdx + fIdx) % 2 === 1;
                    const piece = game.get(sq);
                    const isSelected = selectedSquare === sq;
                    const isTarget = legalTargets.includes(sq);
                    const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
                    const isHint = hintMove && (hintMove.from === sq || hintMove.to === sq);
                    const isKingCheck = kingInCheckSq === sq;

                    return (
                      <button
                        key={sq}
                        type="button"
                        onClick={() => handleSquareClick(sq)}
                        style={{ backgroundColor: isDark ? palette.dark : palette.light }}
                        className={`relative flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                          isSelected ? "ring-2 ring-inset ring-amber-400" : ""
                        }`}
                      >
                        {isLast && <span className="pointer-events-none absolute inset-0 bg-amber-300/35" />}
                        {isHint && <span className="pointer-events-none absolute inset-0 bg-sky-400/40 ring-2 ring-inset ring-sky-300" />}
                        {isSelected && <span className="pointer-events-none absolute inset-0 bg-amber-400/40" />}
                        {isKingCheck && (
                          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(239,68,68,0.85)_0%,rgba(239,68,68,0.25)_70%,transparent_100%)]" />
                        )}

                        {fIdx === 0 && (
                          <span
                            className={`pointer-events-none absolute left-1 top-0.5 font-mono text-[9px] sm:text-[10px] font-semibold ${
                              isDark ? palette.coordDark : palette.coordLight
                            }`}
                          >
                            {rank}
                          </span>
                        )}
                        {rIdx === 7 && (
                          <span
                            className={`pointer-events-none absolute bottom-0.5 right-1 font-mono text-[9px] sm:text-[10px] font-semibold ${
                              isDark ? palette.coordDark : palette.coordLight
                            }`}
                          >
                            {file}
                          </span>
                        )}

                        {isTarget && !piece && (
                          <span className="pointer-events-none h-3 w-3 rounded-full bg-black/25 sm:h-3.5 sm:w-3.5" />
                        )}
                        {isTarget && piece && (
                          <span className="pointer-events-none absolute inset-1 rounded-full border-4 border-black/30" />
                        )}

                        {piece && (
                          <motion.span
                            key={`${sq}-${piece.color}${piece.type}`}
                            initial={{ scale: 0.85 }}
                            animate={{ scale: isSelected ? 1.12 : 1 }}
                            transition={{ duration: 0.14 }}
                            className={`relative z-10 text-3xl sm:text-5xl leading-none ${
                              piece.color === "w"
                                ? "text-[#fffdf7] [text-shadow:0_2px_3px_rgba(0,0,0,0.65),0_0_1px_rgba(0,0,0,0.9)]"
                                : "text-[#141923] [text-shadow:0_1px_2px_rgba(255,255,255,0.25)]"
                            }`}
                          >
                            {PIECE_GLYPHS[`${piece.color}${piece.type.toUpperCase()}`]}
                          </motion.span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Game Over Overlay */}
              <AnimatePresence>
                {isGameOver && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#070b14]/78 backdrop-blur-sm p-6"
                  >
                    <div className="rounded-3xl border border-gold/50 bg-surface p-7 text-center shadow-2xl max-w-xs w-full space-y-3">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold">
                        <Trophy className="h-7 w-7" />
                      </div>
                      <h3 className="font-heading text-2xl font-extrabold text-text">
                        {outcomeHeadline}
                      </h3>
                      {outcomeWinnerText && (
                        <p className="text-sm font-medium text-gold">
                          {outcomeWinnerText}
                        </p>
                      )}
                      {mode === "ai" && eloDelta !== null && (
                        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-1.5 font-mono text-xs font-bold">
                          <span className="text-text-muted">{t.arena.elo}:</span>
                          <span className="text-text">{playerElo}</span>
                          <span
                            className={
                              eloDelta > 0
                                ? "text-emerald-500"
                                : eloDelta < 0
                                ? "text-red-400"
                                : "text-text-subtle"
                            }
                          >
                            ({eloDelta > 0 ? `+${eloDelta}` : eloDelta})
                          </span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => handleNewGame()}
                        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3 text-sm font-bold text-[#0b101b] cursor-pointer"
                      >
                        <RefreshCw className="h-4 w-4" />
                        {t.arena.playAgain}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Player Strip */}
            <div className="mt-3 flex w-full max-w-[600px] items-center justify-between gap-2 rounded-2xl border border-border/80 bg-surface px-4 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-slate-900 border border-gold/40 text-base">
                  {topIsBlack ? "♔" : "♚"}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-bold text-text">
                      {topIsBlack
                        ? mode === "ai"
                          ? t.arena.you
                          : t.arena.player1
                        : mode === "ai"
                        ? t.arena.ai
                        : t.arena.player2}
                    </span>
                    {mode === "ai" && topIsBlack && (
                      <span className="rounded-md bg-ice/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ice">
                        {playerElo}
                      </span>
                    )}
                    {mode === "ai" && !topIsBlack && (
                      <span className="rounded-md bg-gold/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold">
                        {AI_ELO[difficulty]}
                      </span>
                    )}
                    {captured.advantage !== 0 && (
                      <span className="rounded-md bg-gold/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gold">
                        {captured.advantage > 0 ? `+${captured.advantage}` : captured.advantage}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 text-sm leading-none min-h-[16px]">
                    {(topIsBlack ? captured.whiteCaptured : captured.blackCaptured).map((p, i) => (
                      <span key={i} className="text-text-muted">
                        {PIECE_GLYPHS[`${topIsBlack ? "b" : "w"}${p.toUpperCase()}`]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {timePreset === "unlimited" ? (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isGameOver
                        ? "bg-gold/20 text-gold"
                        : isCheck
                        ? "bg-red-500/20 text-red-400 animate-pulse"
                        : "bg-surface-elevated text-text-muted"
                    }`}
                  >
                    {statusText}
                  </span>
                ) : (
                  <div
                    className={`rounded-xl border px-3 py-1.5 font-mono text-sm font-bold ${
                      (topIsBlack ? turn === "w" : turn === "b") && !isGameOver
                        ? (topIsBlack ? whiteTime : blackTime) <= 20
                          ? "border-red-500/60 bg-red-500/15 text-red-400 animate-pulse"
                          : "border-gold/50 bg-gold/15 text-gold"
                        : "border-border bg-bg text-text-muted"
                    }`}
                  >
                    {formatClock(topIsBlack ? whiteTime : blackTime)}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel: ELO, Controls, History */}
          <div className="lg:col-span-4 space-y-5">
            {/* ELO Rating Card */}
            <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-surface-elevated via-surface to-bg p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {t.arena.elo}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-extrabold text-text">
                    {playerElo}
                  </div>
                </div>
                <svg viewBox="0 0 100 34" className="h-10 w-28 overflow-visible">
                  <polyline
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={sparkPoints}
                  />
                </svg>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/60 pt-3 text-center">
                <div>
                  <div className="font-mono text-sm font-bold text-emerald-500">{wins}</div>
                  <div className="text-[10px] text-text-subtle">{t.arena.wins}</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-ice">{draws}</div>
                  <div className="text-[10px] text-text-subtle">{t.arena.draws}</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-red-400">{losses}</div>
                  <div className="text-[10px] text-text-subtle">{t.arena.losses}</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="rounded-3xl border border-border/80 bg-surface p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleNewGame()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-3 py-2.5 text-xs font-bold text-[#0b101b] hover:brightness-110 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.arena.newGame}
                </button>
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0 || isGameOver}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2.5 text-xs font-semibold text-text hover:border-gold disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                  {t.arena.undo}
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2.5 text-xs font-semibold text-text hover:border-gold cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {t.arena.flip}
                </button>
                <button
                  type="button"
                  onClick={handleHint}
                  disabled={isGameOver || aiThinking}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2.5 text-xs font-semibold text-text hover:border-ice disabled:opacity-40 cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-ice" />
                  {t.arena.hint}
                </button>
              </div>

              {/* Resign & Draw Row */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleOfferDraw}
                  disabled={isGameOver || history.length < 2}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ice/35 bg-ice/10 px-3 py-2.5 text-xs font-semibold text-ice hover:bg-ice/20 disabled:opacity-40 cursor-pointer"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  {t.arena.offerDraw}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResign(true)}
                  disabled={isGameOver || history.length === 0}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/20 disabled:opacity-40 cursor-pointer"
                >
                  <Flag className="h-3.5 w-3.5" />
                  {t.arena.resign}
                </button>
              </div>

              {/* Inline Resign Confirmation */}
              <AnimatePresence>
                {confirmResign && !isGameOver && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5">
                      <span className="text-xs font-semibold text-red-400">
                        {t.arena.confirmResign}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={handleResignConfirm}
                          className="rounded-lg bg-red-500 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                        >
                          {t.arena.yes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResign(false)}
                          className="rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text cursor-pointer"
                        >
                          {t.arena.no}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Time Control */}
              <div>
                <div className="mb-2 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
                  <Clock className="h-3 w-3" />
                  {t.arena.timeControl}
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(Object.keys(TIME_PRESETS) as TimePreset[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setTimePreset(key);
                        handleNewGame(key);
                      }}
                      className={`rounded-lg py-1.5 font-mono text-xs font-bold transition-all cursor-pointer ${
                        timePreset === key
                          ? "border border-gold/60 bg-gold/15 text-gold"
                          : "border border-border bg-bg text-text-muted hover:text-text"
                      }`}
                    >
                      {TIME_PRESETS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Difficulty */}
              {mode === "ai" && (
                <div>
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
                    {t.arena.difficulty}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["easy", "medium", "hard"] as AIDifficulty[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setDifficulty(lvl)}
                        className={`rounded-lg py-2 px-1 text-center transition-all cursor-pointer ${
                          difficulty === lvl
                            ? "border border-gold/60 bg-gold/15 text-gold"
                            : "border border-border bg-bg text-text-muted hover:text-text"
                        }`}
                      >
                        <div className="text-[11px] font-bold">{t.arena[lvl]}</div>
                        <div className="font-mono text-[9px] opacity-75">{AI_ELO[lvl]} ELO</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Board Theme */}
              <div>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
                  {t.arena.boardTheme}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { key: "winter", label: t.arena.themeWinter, swatch: "bg-[#2d4b73]" },
                      { key: "classic", label: t.arena.themeClassic, swatch: "bg-[#a67549]" },
                      { key: "emerald", label: t.arena.themeEmerald, swatch: "bg-[#4f7a59]" },
                    ] as const
                  ).map((bt) => (
                    <button
                      key={bt.key}
                      type="button"
                      onClick={() => setBoardTheme(bt.key)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 px-1 text-[11px] font-semibold transition-all cursor-pointer ${
                        boardTheme === bt.key
                          ? "border-gold/60 bg-gold/10 text-text"
                          : "border-border bg-bg text-text-muted hover:text-text"
                      }`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${bt.swatch}`} />
                      <span className="truncate">{bt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sound & PGN */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-text hover:border-gold/50 cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-gold" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-text-subtle" />
                  )}
                  {soundEnabled ? t.arena.soundOn : t.arena.soundOff}
                </button>
                <button
                  type="button"
                  onClick={handleCopyPgn}
                  disabled={history.length === 0}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-text hover:border-gold/50 disabled:opacity-40 cursor-pointer"
                >
                  {pgnCopied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {pgnCopied ? t.arena.copied : t.arena.copyPgn}
                </button>
              </div>
            </div>

            {/* Move History */}
            <div className="rounded-3xl border border-border/80 bg-surface p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-heading text-base font-bold text-text">
                  <Crown className="h-4 w-4 text-gold" />
                  {t.arena.moves}
                </h3>
                <span className="font-mono text-xs text-text-subtle">{history.length}</span>
              </div>

              {movePairs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-text-muted">
                  {t.arena.noMoves}
                </div>
              ) : (
                <div className="max-h-56 overflow-y-auto pr-1 space-y-1">
                  {movePairs.map((pair) => (
                    <div
                      key={pair.num}
                      className="grid grid-cols-12 items-center rounded-lg px-2.5 py-1.5 font-mono text-xs odd:bg-surface-elevated/60"
                    >
                      <span className="col-span-2 text-text-subtle">{pair.num}.</span>
                      <span className="col-span-5 font-semibold text-text">{pair.w}</span>
                      <span className="col-span-5 text-text-muted">{pair.b ?? ""}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
