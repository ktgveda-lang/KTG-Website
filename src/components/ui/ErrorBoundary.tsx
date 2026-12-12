"use client";
import React from "react";
interface Props {
    fallback?: React.ReactNode;
    children: React.ReactNode;
}
export default class ErrorBoundary extends React.Component<Props, {
    hasError: boolean;
}> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(_: Error) {
        return { hasError: true };
    }
    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return this.props.fallback ?? <p className="text-center py-8 text-red-600">Something went wrong.</p>;
        }
        return this.props.children;
    }
}
