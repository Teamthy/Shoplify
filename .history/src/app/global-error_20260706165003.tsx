"use client";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html lang="en">
            <body>
                <div
                    style={{
                        minHeight: "100vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "system-ui, sans-serif",
                        backgroundColor: "#fff",
                    }}
                >
                    <div style={{ textAlign: "center", maxWidth: 400, padding: "2rem" }}>
                        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
                            Critical Error
                        </h1>
                        <p style={{ color: "#666", marginBottom: "1.5rem" }}>
                            {error.message ?? "A critical error occurred."}
                        </p>
                        <button
                            onClick={reset}
                            style={{
                                padding: "0.75rem 1.5rem",
                                borderRadius: "0.5rem",
                                background: "#ff2d5b",
                                color: "#fff",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "0.875rem",
                                fontWeight: 600,
                            }}
                        >
                            Reload App
                        </button>
                    </div>
                </div>
            </body>
        </html>
    );
}