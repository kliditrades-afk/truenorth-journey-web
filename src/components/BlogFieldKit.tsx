import { ArrowUpRight, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

export const BlogFieldKit = () => (
  <aside className="my-8 max-w-3xl border-y border-border/70 py-4 sm:my-10 sm:py-5">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="flex items-start gap-3">
        <Ticket className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden />
        <div>
          <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
            // SIDE NOTE
          </span>
          <h2 className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-foreground">
            Prop firm codes
          </h2>
          <p className="mt-1 text-xs text-muted-foreground font-body">
            If you are comparing firms, the current code sheet lives in the field kit.
          </p>
        </div>
      </div>
      <Link
        to="/discounts"
        className="inline-flex w-fit items-center gap-1.5 border-b border-primary/50 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary hover:border-primary hover:text-foreground"
      >
        open field kit
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </div>
  </aside>
);
