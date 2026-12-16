import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
  componentStack: string | null;
  copied: boolean;
}

/**
 * Top-level boundary around the root App: a runtime error anywhere in the
 * tree shows a readable message plus the exact error details (name, message,
 * component stack) so a visitor can copy and send them, instead of a blank page.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null, componentStack: null, copied: false };

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("App crashed:", error, info.componentStack);
    this.setState({ componentStack: info.componentStack ?? null });
  }

  private errorText = (): string => {
    const { error, componentStack } = this.state;
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "unknown";
    return [
      `name: ${error?.name ?? "unknown"}`,
      `message: ${error?.message ?? "no message"}`,
      `componentStack:`,
      componentStack ?? "(none)",
      `stack:`,
      error?.stack ?? "(none)",
      `userAgent: ${ua}`,
    ].join("\n");
  };

  private copyError = () => {
    const text = this.errorText();
    const done = () => this.setState({ copied: true });
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => this.fallbackCopy(text, done));
    } else {
      this.fallbackCopy(text, done);
    }
  };

  // execCommand fallback for iOS Safari without a secure-context clipboard.
  private fallbackCopy = (text: string, done: () => void) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch {
      done();
    }
  };

  render() {
    const { error, componentStack, copied } = this.state;
    if (!error) return this.props.children;

    const stackLines = (componentStack || error.stack || "").split("\n").slice(0, 6).join("\n");

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
        <div className="w-full max-w-md border border-border bg-card p-5 sm:p-6 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">truenorthtradr</span>
          <p className="text-sm mt-3 mb-4">Something went wrong while loading the site.</p>

          <div className="text-left border border-border bg-background p-3 mb-4">
            <p className="font-mono text-[11px] text-destructive break-words">
              <span className="text-muted-foreground">name: </span>{error.name}
            </p>
            <p className="font-mono text-[11px] text-foreground break-words mt-1">
              <span className="text-muted-foreground">message: </span>{error.message}
            </p>
            {stackLines && (
              <pre className="font-mono text-[10px] text-muted-foreground whitespace-pre-wrap break-words mt-2 max-h-40 overflow-y-auto">
                {stackLines}
              </pre>
            )}
          </div>

          <button
            onClick={this.copyError}
            className="border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-primary"
          >
            {copied ? "Copied" : "Copy Error"}
          </button>
          <button
            onClick={() => window.location.reload()}
            className="ml-2 border border-primary/40 px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-primary"
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }
}
