import * as React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface ResponsiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialog({ open, onOpenChange, children, className }: ResponsiveDialogProps) {
  const isMobile = useIsMobile();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${
          isMobile
            ? "!top-4 !left-4 !right-auto !bottom-auto !translate-x-0 !translate-y-0 w-[90vw] max-w-md max-h-[85vh] overflow-y-auto"
            : ""
        } ${className || ""}`}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}

interface ResponsiveDialogTriggerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialogWithTrigger({ open, onOpenChange, trigger, children, className }: ResponsiveDialogTriggerProps) {
  const isMobile = useIsMobile();

  return (
    <>
      <div onClick={() => onOpenChange(true)}>{trigger}</div>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className={`${
            isMobile
              ? "!top-4 !left-4 !right-auto !bottom-auto !translate-x-0 !translate-y-0 w-[90vw] max-w-md max-h-[85vh] overflow-y-auto"
              : ""
          } ${className || ""}`}
        >
          {children}
        </DialogContent>
      </Dialog>
    </>
  );
}

// Re-export header components that work in both contexts
export { DialogHeader as ResponsiveDialogHeader } from "@/components/ui/dialog";
export { DialogTitle as ResponsiveDialogTitle } from "@/components/ui/dialog";
export { DialogDescription as ResponsiveDialogDescription } from "@/components/ui/dialog";
export { DialogDescription as ResponsiveDialogDescription } from "@/components/ui/dialog";
