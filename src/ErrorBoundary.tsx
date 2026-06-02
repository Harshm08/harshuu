import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px", fontFamily: "monospace", background: "#0a0e1a", color: "#f87171", minHeight: "100vh" }}>
          <h1 style={{ fontSize: "1.5rem" }}>⚠️ React Error Boundary</h1>
          <pre style={{ background: "#111827", padding: "16px", borderRadius: "8px", whiteSpace: "pre-wrap", color: "#fca5a5", marginTop: "16px" }}>
            {this.state.error && this.state.error.toString()}
            {this.state.errorInfo && "\n\nComponent Stack:" + this.state.errorInfo.componentStack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
