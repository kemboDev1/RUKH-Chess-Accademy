import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Crown,
  Lightbulb,
  RotateCcw,
  RefreshCw,
  Snowflake,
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

export function ChessArenaPage() {
  const { t } = useT();
  const { soundEnabled, toggleSound, boardTheme, setBoardTheme } = useUIStore();

  const gameRef = useRef(new Chess());
  const [fen, setFen] = useState(gameRef.current.fen());
  const [mode, setMode] = useState<"ai" | "friend">("ai");
  const [difficulty, setDifficulty] = useState<AIDifficulty>("medium");
  const [flipped, setFlipped] = useState(false);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<Square[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [hintMove, setHintMove] = useState<{ from: Square; to: Square } | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const game = gameRef.current;
  const isCheck = game.isCheck();
  const isCheckmate = game.isCheckmate();
  const isStalemate = game.isStalemate();
  const isDraw = game.isDraw();
  const isGameOver = game.isGameOver();
  const turn = game.turn();

  const captured = useMemo(() => getCapturedPieces(game), [fen]);
  const palette = BOARD_PALETTES[boardTheme];

  const syncState = useCallback(() => {
    setFen(gameRef.current.fen());
    setHistory(gameRef.current.history());
  }, []);

  const triggerSoundForMove = useCallback(
    (flags: string, capturedPiece?: string) => {
      if (!soundEnabled) return;
      const g = gameRef.current;
      if (g.isGameOver()) {
        playChessSound("gameover");
      } else if (g.isCheck()) {
        playChessSound("check");
      } else if (flags.includes("k") || flags.includes("q")) {
        playChessSound("castle");
      } else if (capturedPiece) {
        playChessSound("capture");
      } else {
        playChessSound("move");
      }
    },
    [soundEnabled]
  );

  // Trigger AI move when playing vs AI and it's Black's turn
  useEffect(() => {
    if (mode !== "ai" || turn !== "b" || isGameOver) return;
    setAiThinking(true);
    const timer = window.setTimeout(() => {
      const move = chooseBestMove(gameRef.current, difficulty);
      if (move) {
        const res = gameRef.current.move(move);
        if (res) {
          setLastMove({ from: res.from, to: res.to });
          setHintMove(null);
          triggerSoundForMove(res.flags, res.captured);
          syncState();
        }
      }
      setAiThinking(false);
    }, difficulty === "hard" ? 480 : 340);

    return () => window.clearTimeout(timer);
  }, [mode, turn, fen, difficulty, isGameOver, triggerSoundForMove, syncState]);

  const handleSquareClick = (sq: Square) => {
    if (isGameOver || aiThinking) return;
    if (mode === "ai" && turn === "b") return;

    // If a piece is already selected and user clicks a legal target
    if (selectedSquare && legalTargets.includes(sq)) {
      const res = gameRef.current.move({
        from: selectedSquare,
        to: sq,
        promotion: "q",
      });
      if (res) {
        setLastMove({ from: res.from, to: res.to });
        setSelectedSquare(null);
        setLegalTargets([]);
        setHintMove(null);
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

  const handleNewGame = () => {
    gameRef.current.reset();
    setSelectedSquare(null);
    setLegalTargets([]);
    setLastMove(null);
    setHintMove(null);
    setAiThinking(false);
    syncState();
  };

  const handleUndo = () => {
    if (aiThinking) return;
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
    if (best) {
      setHintMove({ from: best.from, to: best.to });
    }
  };

  const displayRanks = flipped ? [...RANKS].reverse() : RANKS;
  const displayFiles = flipped ? [...FILES].reverse() : FILES;

  // Locate king square if in check
  let kingInCheckSq: Square | null = null;
  if (isCheck) {
    const board = game.board();
    for (const row of board) {
      for (const cell of row) {
        if (cell && cell.type === "k" && cell.color === turn) {
          kingInCheckSq = cell.square;
        }
      }
    }
  }

  // Group history into pairs
  const movePairs: { num: number; w: string; b?: string }[] = [];
  for (let i = 0; i < history.length; i += 2) {
    movePairs.push({ num: i / 2 + 1, w: history[i], b: history[i + 1] });
  }

  const statusText = isCheckmate
    ? `${t.arena.checkmate} ${turn === "w" ? t.arena.blackWins : t.arena.whiteWins}`
    : isStalemate
    ? t.arena.stalemate
    : isDraw
    ? t.arena.draw
    : aiThinking
    ? t.arena.aiThinking
    : `${turn === "w" ? t.arena.whiteTurn : t.arena.blackTurn}${isCheck ? ` • ${t.arena.check}` : ""}`;

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-ice/35 bg-ice/10 px-3 py-1 text-xs font-semibold text-ice">
              <Snowflake className="h-3.5 w-3.5" />
              {t.arena.tag}
            </div>
            <h1 className="mt-2 font-serif text-3xl font-bold text-text sm:text-5xl">
              {t.arena.title}
            </h1>
            <p className="mt-1.5 text-sm text-text-muted sm:text-base">
              {t.arena.subtitle}
            </p>
          </div>

          {/* Mode Toggle */}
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

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Board Column */}
          <div className="lg:col-span-8 flex flex-col items-center">
            {/* Top Player Strip */}
            <div className="mb-3 flex w-full max-w-[600px] items-center justify-between rounded-2xl border border-border/80 bg-surface px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-100 border border-border text-sm">
                  {flipped ? "♔" : "♚"}
                </div>
                <div>
                  <div className="text-xs font-semibold text-text">
                    {flipped ? t.arena.you : mode === "ai" ? t.arena.ai : t.arena.player2}
                  </div>
                  <div className="flex items-center gap-0.5 text-sm leading-none min-h-[16px]">
                    {(flipped ? captured.whiteCaptured : captured.blackCaptured).map((p, i) => (
                      <span key={i} className="text-text-muted">
                        {PIECE_GLYPHS[`${flipped ? "b" : "w"}${p.toUpperCase()}`]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isGameOver
                    ? "bg-gold/20 text-gold"
                    : isCheck
                    ? "bg-red-500/20 text-red-400 animate-pulse"
                    : "bg-surface-elevated text-text-muted"
                }`}
              >
                {statusText}
              </div>
            </div>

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
                        style={{
                          backgroundColor: isDark ? palette.dark : palette.light,
                        }}
                        className={`relative flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                          isSelected ? "ring-2 ring-inset ring-amber-400" : ""
                        }`}
                      >
                        {/* Highlights */}
                        {isLast && (
                          <span className="pointer-events-none absolute inset-0 bg-amber-300/35" />
                        )}
                        {isHint && (
                          <span className="pointer-events-none absolute inset-0 bg-sky-400/40 ring-2 ring-inset ring-sky-300" />
                        )}
                        {isSelected && (
                          <span className="pointer-events-none absolute inset-0 bg-amber-400/40" />
                        )}
                        {isKingCheck && (
                          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(239,68,68,0.85)_0%,rgba(239,68,68,0.25)_70%,transparent_100%)]" />
                        )}

                        {/* Coordinates */}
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

                        {/* Legal Move Dot / Ring */}
                        {isTarget && !piece && (
                          <span className="pointer-events-none h-3 w-3 rounded-full bg-black/25 sm:h-3.5 sm:w-3.5" />
                        )}
                        {isTarget && piece && (
                          <span className="pointer-events-none absolute inset-1 rounded-full border-4 border-black/30" />
                        )}

                        {/* Piece Glyph */}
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
                    className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#070b14]/75 backdrop-blur-sm p-6"
                  >
                    <div className="rounded-3xl border border-gold/50 bg-surface p-7 text-center shadow-2xl max-w-xs w-full">
                      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold">
                        <Trophy className="h-7 w-7" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-text">
                        {isCheckmate ? t.arena.checkmate : isStalemate ? t.arena.stalemate : t.arena.draw}
                      </h3>
                      {isCheckmate && (
                        <p className="mt-1.5 text-sm font-medium text-gold">
                          {turn === "w" ? t.arena.blackWins : t.arena.whiteWins}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={handleNewGame}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#c49620] px-6 py-3 text-sm font-semibold text-[#0b101b] cursor-pointer"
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
            <div className="mt-3 flex w-full max-w-[600px] items-center justify-between rounded-2xl border border-border/80 bg-surface px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-slate-900 border border-gold/40 text-sm">
                  {flipped ? "♚" : "♔"}
                </div>
                <div>
                  <div className="text-xs font-semibold text-text">
                    {flipped ? (mode === "ai" ? t.arena.ai : t.arena.player2) : mode === "ai" ? t.arena.you : t.arena.player1}
                  </div>
                  <div className="flex items-center gap-0.5 text-sm leading-none min-h-[16px]">
                    {(flipped ? captured.blackCaptured : captured.whiteCaptured).map((p, i) => (
                      <span key={i} className="text-text-muted">
                        {PIECE_GLYPHS[`${flipped ? "w" : "b"}${p.toUpperCase()}`]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {captured.advantage !== 0 && (
                <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-gold">
                  {t.arena.material}: {captured.advantage > 0 ? `+${captured.advantage}` : captured.advantage}
                </span>
              )}
            </div>
          </div>

          {/* Side Controls & Move History */}
          <div className="lg:col-span-4 space-y-5">
            {/* Action Buttons */}
            <div className="rounded-3xl border border-border/80 bg-surface p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleNewGame}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#c49620] px-4 py-2.5 text-xs font-semibold text-[#0b101b] hover:brightness-110 transition-all cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.arena.newGame}
                </button>
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-xs font-semibold text-text hover:border-gold disabled:opacity-40 transition-all cursor-pointer"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                  {t.arena.undo}
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-xs font-semibold text-text hover:border-gold transition-all cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {t.arena.flip}
                </button>
                <button
                  type="button"
                  onClick={handleHint}
                  disabled={isGameOver || aiThinking}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-xs font-semibold text-text hover:border-ice disabled:opacity-40 transition-all cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-ice" />
                  {t.arena.hint}
                </button>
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
                        className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                          difficulty === lvl
                            ? "border border-gold/60 bg-gold/15 text-gold"
                            : "border border-border bg-bg text-text-muted hover:text-text"
                        }`}
                      >
                        {t.arena[lvl]}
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

              {/* Sound toggle */}
              <button
                type="button"
                onClick={toggleSound}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-bg px-4 py-2.5 text-xs font-semibold text-text hover:border-gold/50 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-gold" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-text-subtle" />
                  )}
                  {soundEnabled ? t.arena.soundOn : t.arena.soundOff}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    soundEnabled ? "bg-emerald-500" : "bg-text-subtle"
                  }`}
                />
              </button>
            </div>

            {/* Move History */}
            <div className="rounded-3xl border border-border/80 bg-surface p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-text">
                  <Crown className="h-4 w-4 text-gold" />
                  {t.arena.moves}
                </h3>
                <span className="font-mono text-xs text-text-subtle">
                  {history.length}
                </span>
              </div>

              {movePairs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border py-8 text-center text-xs text-text-muted">
                  {t.arena.noMoves}
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto pr-1 space-y-1">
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
