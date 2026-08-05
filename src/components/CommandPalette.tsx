import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

type Target = { label: string; href: string; group: string; hint: string };

const TARGETS: Target[] = [
  { label: "Home", href: "/", group: "PAGES", hint: "index" },
  { label: "Detailed Stats", href: "/detailed-stats", group: "PAGES", hint: "pnl / roi / calendar" },
  { label: "More Achievements", href: "/more-achievements", group: "PAGES", hint: "certificate vault" },
  { label: "Prop Experience", href: "/prop-experience", group: "PAGES", hint: "firm reviews" },
  { label: "Bad Prop Rules", href: "/bad-prop-rules", group: "PAGES", hint: "predatory rules" },
  { label: "Discounts", href: "/discounts", group: "PAGES", hint: "promo codes" },
  { label: "Trading Platforms", href: "/trading-platforms", group: "PAGES", hint: "mt5 / ctrader" },
  { label: "Resources and Tools", href: "/resources-and-tools", group: "PAGES", hint: "study / order flow" },
  { label: "Performance", href: "/#detailed-statistics", group: "SECTIONS", hint: "live metrics" },
  { label: "Skills", href: "/#skills", group: "SECTIONS", hint: "toolset" },
  { label: "About", href: "/#about", group: "SECTIONS", hint: "founder log" },
  { label: "FAQ", href: "/#faq", group: "SECTIONS", hint: "questions" },
  { label: "Contact", href: "/#contact", group: "SECTIONS", hint: "reach robert" },
];

export const CommandPalette = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const groups = useMemo(() => {
    const map = new Map<string, Target[]>();
    for (const t of TARGETS) {
      map.set(t.group, [...(map.get(t.group) ?? []), t]);
    }
    return [...map.entries()];
  }, []);

  const go = (href: string) => {
    onOpenChange(false);
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const base = path || "/";
      if (location.pathname === base) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(base);
        window.setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 300);
      }
      return;
    }
    navigate(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <VisuallyHidden>
        <DialogTitle>Site command palette</DialogTitle>
      </VisuallyHidden>
      <div className="border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center justify-between">
        <span>// command_palette</span>
        <span className="text-primary">ESC to close</span>
      </div>
      <CommandInput placeholder="type a route, section or keyword..." className="font-mono text-sm" />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty className="py-6 font-mono text-xs text-muted-foreground">
          &gt; no matching route.
        </CommandEmpty>
        {groups.map(([group, items]) => (
          <CommandGroup
            key={group}
            heading={<span className="font-mono text-[9px] uppercase tracking-[0.2em]">{group}</span>}
          >
            {items.map((t, i) => (
              <CommandItem
                key={t.href}
                value={`${t.label} ${t.hint} ${t.href}`}
                onSelect={() => go(t.href)}
                className="font-mono text-xs rounded-none data-[selected=true]:bg-muted"
              >
                <span className="tabular-nums text-muted-foreground w-6">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-foreground uppercase tracking-wider">{t.label}</span>
                <span className="ml-auto text-[10px] text-muted-foreground">// {t.hint}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
      <div className="border-t border-border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
        ENTER: navigate &nbsp;│&nbsp; ↑↓: browse &nbsp;│&nbsp; CTRL+K: toggle
      </div>
    </CommandDialog>
  );
};

export const useCommandPalette = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return { open, setOpen };
};
