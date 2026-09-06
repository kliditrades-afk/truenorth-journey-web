import { Link } from "react-router-dom";

interface Faq {
  q: string;
  a: React.ReactNode;
}

const TRADER_FAQS: Faq[] = [
  {
    q: "What should I look for in a prop firm?",
    a: (
      <>
        Look for transparent rules, reasonable drawdown limits, no hidden fees, and verified payout history. Check my{" "}
        <Link to="/prop-experience" className="text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] underline underline-offset-2">
          Prop Firm Reviews
        </Link>{" "}
        for detailed breakdowns.
      </>
    ),
  },
  {
    q: "How do I choose a trading strategy?",
    a: "Match your strategy to your psychology and schedule. This is only but a block that makes up an edge.",
  },
  {
    q: "How long to get funded?",
    a: "Depends on your skill and the firm. With a solid strategy and risk management, most traders pass in 2–8 weeks.",
  },
  {
    q: "What is TNT ASSIST?",
    a: (
      <>
        TNT ASSIST is our built-in AI assistant powered by{" "}
        <strong className="text-foreground">Johnny Storm</strong>. Click the [ tnt_assist ] terminal to ask about
        trading stats, reviews, discount codes, and more.
      </>
    ),
  },
];

const FIRM_FAQS: Faq[] = [
  {
    q: "Are prop firm challenges worth it?",
    a: (
      <>
        Yes, if you pick firms with fair rules. Avoid firms with{" "}
        <Link to="/bad-prop-rules" className="text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] underline underline-offset-2">
          Bad Prop Rules
        </Link>{" "}
        that set you up to fail. Use my discount codes to reduce challenge costs.
      </>
    ),
  },
  {
    q: "Do prop firms actually pay out?",
    a: "Reputable ones do. truenorthtradr only recommends firms that have been personally tested or have verified payout proof. See the Top-Rated Prop Firms for 2026.",
  },
  {
    q: "Is this truenorthtrader?",
    a: (
      <>
        No. This is <strong className="text-foreground">truenorthtradr</strong> (without the 'e'). A private portfolio
        for documenting trading achievements by Robert — not affiliated with any commercial "trader" domains.
      </>
    ),
  },
  {
    q: "How are firms held accountable here?",
    a: "Every recommendation is grounded in personal trading experience. If a firm changes rules unfairly or stalls payouts, they get called out and may be moved to the Prop Firms to Avoid list.",
  },
];

const FaqColumn = ({ heading, label, items }: { heading: string; label: string; items: Faq[] }) => (
  <div className="flex-1">
    <span
      className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      // {label}
    </span>
    <h3
      className="font-mono text-base md:text-lg font-bold uppercase tracking-wider text-foreground mb-6"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      {heading}
    </h3>
    <div className="border-l border-dashed border-[var(--blueprint-line)]">
      {items.map((item, i) => (
        <details key={i} className="group pl-5 border-b border-[var(--blueprint-hairline)]">
          <summary
            className="cursor-pointer list-none py-3.5 flex items-center justify-between text-sm text-foreground"
            style={{ fontFamily: "'Roboto Mono', 'JetBrains Mono', monospace" }}
          >
            <span>
              <span className="text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] mr-2">▸</span>
              {item.q}
            </span>
            <svg
              className="w-3.5 h-3.5 shrink-0 ml-4 text-muted-foreground group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="pb-4 pl-5 text-sm text-muted-foreground leading-relaxed font-body">{item.a}</div>
        </details>
      ))}
    </div>
  </div>
);

export const FaqDualSection = () => {
  return (
    <section id="faq" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// faq_modules</span>
          <h2 className="text-foreground mt-2 mb-3">
            Frequently Asked <span className="metallic-accent">Questions</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary mb-4" />
          <p className="text-sm text-muted-foreground max-w-2xl">
            Two modules: one focused on trader mechanics, the other on prop firm accountability standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
          <div className="md:pr-10 md:border-r md:border-dashed md:border-[var(--blueprint-line)]">
            <FaqColumn heading="for traders" label="module_a // mechanics" items={TRADER_FAQS} />
          </div>
          <div className="md:pl-10">
            <FaqColumn heading="for prop firms" label="module_b // accountability" items={FIRM_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqDualSection;