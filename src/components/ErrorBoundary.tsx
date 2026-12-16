import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level boundary around the root App: a runtime error anywhere in the
 * tree shows a readable message instead of a blank white page.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("App crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background text-foreground text-center p-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">truenorthtradr</span>
          <p className="text-sm max-w-sm">Something went wrong while loading the site.</p>
          <button
            onClick={() => window.location.reload()}
            className="border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-primary"
          >
            Refresh the page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
