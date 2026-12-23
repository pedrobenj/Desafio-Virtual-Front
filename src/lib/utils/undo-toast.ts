import { toast } from "sonner";

export function undoToast(message: string, onUndo: () => void) {
  toast.success(message, { action: { label: "Desfazer", onClick: onUndo } });
}
