import * as React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

interface ResponsiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialog({ open, onOpenChange, children, className }: ResponsiveDialogProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="left" className={`w-[90vw] max-w-md overflow-y-auto ${className || ""}`}>
          {children}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={className}>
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
      {isMobile ? (
        <Sheet open={open} onOpenChange={onOpenChange}>
          <SheetContent side="left" className={`w-[90vw] max-w-md overflow-y-auto ${className || ""}`}>
            {children}
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className={className}>
            {children}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

// Re-export header components that work in both contexts
export { DialogHeader as ResponsiveDialogHeader } from "@/components/ui/dialog";
export { DialogTitle as ResponsiveDialogTitle } from "@/components/ui/dialog";
export { DialogDescription as ResponsiveDialogDescription } from "@/components/ui/dialog";
