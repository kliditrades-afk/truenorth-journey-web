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
        className={`max-w-[85vw] sm:max-w-md left-4 top-4 translate-x-0 translate-y-0 md:left-[50%] md:top-[50%] md:translate-x-[-50%] md:translate-y-[-50%] max-h-[85vh] overflow-y-auto ${className || ""}`}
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
          className={`max-w-[85vw] sm:max-w-md left-4 top-4 translate-x-0 translate-y-0 md:left-[50%] md:top-[50%] md:translate-x-[-50%] md:translate-y-[-50%] max-h-[85vh] overflow-y-auto ${className || ""}`}
        >
          {children}
        </DialogContent>
      </Dialog>
    </>
  );
}

export { DialogHeader as ResponsiveDialogHeader, DialogTitle as ResponsiveDialogTitle, DialogDescription as ResponsiveDialogDescription } from "@/components/ui/dialog";
