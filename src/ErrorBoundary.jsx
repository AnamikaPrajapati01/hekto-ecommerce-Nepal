/**
 * ErrorBoundary - Catches React crashes and shows a friendly error screen.
 * If any child component throws an error, this shows the error instead of a blank page.
 * Must be a class component (React's Error Boundary API only works with classes).
 */

import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("FATAL ERROR CAUGHT BY BOUNDARY:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: '40px',
                    backgroundColor: '#fff',
                    color: '#e11d48',
                    fontFamily: 'sans-serif',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>Oops! App Crashed</h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '600px', color: '#4b5563' }}>
                        The Hekto application encountered an unexpected error.
                    </p>
                    <div style={{
                        backgroundColor: '#f3f4f6',
                        padding: '20px',
                        borderRadius: '8px',
                        textAlign: 'left',
                        width: '100%',
                        maxWidth: '800px',
                        overflowX: 'auto',
                        border: '1px solid #d1d5db'
                    }}>
                        <p style={{ fontWeight: 'bold', borderBottom: '1px solid #d1d5db', paddingBottom: '10px', marginBottom: '10px' }}>
                            Error Details:
                        </p>
                        <pre style={{ margin: 0, fontSize: '14px', whiteSpace: 'pre-wrap' }}>
                            {this.state.error && this.state.error.toString()}
                        </pre>
                        <p style={{ fontWeight: 'bold', marginTop: '20px', borderBottom: '1px solid #d1d5db', paddingBottom: '10px', marginBottom: '10px' }}>
                            Stack Trace:
                        </p>
                        <pre style={{ margin: 0, fontSize: '12px', whiteSpace: 'pre-wrap', color: '#6b7280' }}>
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: '30px',
                            backgroundColor: '#fb2e86',
                            color: 'white',
                            padding: '12px 24px',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Try Refreshing the Page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
