import * as React from "react";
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
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`w-[92vw] sm:w-[85vw] md:w-full max-h-[80vh] sm:max-h-[90vh] overflow-y-auto p-3 sm:p-6 ${className || ""}`}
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
  return (
    <>
      <div onClick={() => onOpenChange(true)}>{trigger}</div>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className={`w-[92vw] sm:w-[85vw] md:w-full max-h-[80vh] sm:max-h-[90vh] overflow-y-auto p-3 sm:p-6 ${className || ""}`}
        >
          {children}
        </DialogContent>
      </Dialog>
    </>
  );
}

export { DialogHeader as ResponsiveDialogHeader, DialogTitle as ResponsiveDialogTitle, DialogDescription as ResponsiveDialogDescription } from "@/components/ui/dialog";
