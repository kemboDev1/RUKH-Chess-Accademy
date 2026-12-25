import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { RotateCw, Undo2 } from "lucide-react";

export interface ChessGameControlsProps {
  onUndo: () => void;
  onReset: () => void;
  onFlip: () => void;
  disabled?: boolean;
}

export function ChessGameControls({
  onUndo,
  onReset,
  onFlip,
  disabled = false,
}: ChessGameControlsProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <IconButton
          variant="outline"
          size="sm"
          onClick={onUndo}
          disabled={disabled}
          title={t("chess.undo")}
        >
          <Undo2 className="w-4 h-4" />
        </IconButton>
        <IconButton
          variant="outline"
          size="sm"
          onClick={onFlip}
          disabled={disabled}
          title={t("chess.flip")}
        >
          <RotateCw className="w-4 h-4" />
        </IconButton>
        <Button variant="outline" size="sm" onClick={onReset} disabled={disabled}>
          {t("chess.reset")}
        </Button>
      </div>
      <div className="text-xs text-text-muted">
        {t("chess.localNotice")}
      </div>
    </div>
  );
}
