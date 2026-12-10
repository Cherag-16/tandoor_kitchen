"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-CA">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#FAF6F0",
          color: "#1A110B",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "520px",
            width: "100%",
            backgroundColor: "#FDFBF7",
            border: "1px solid rgba(158, 75, 47, 0.25)",
            borderRadius: "28px",
            padding: "40px 28px",
            textAlign: "center",
            boxShadow: "0 20px 40px -15px rgba(158, 75, 47, 0.14)",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#873C22",
              fontWeight: 700,
              marginBottom: "10px",
            }}
          >
            tandùr Kitchen &amp; Bar
          </p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "32px",
              fontWeight: 400,
              margin: "0 0 12px 0",
            }}
          >
            Temporary Service Interruption
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#5A4538",
              lineHeight: 1.6,
              margin: "0 0 24px 0",
            }}
          >
            Please try reloading the page. For immediate reservations or enquiries in Oakville, call 905-582-1253 or email tanduroakville@gmail.com.
          </p>
          {error?.digest && (
            <p style={{ fontSize: "11px", color: "#7D685C", marginBottom: "20px" }}>
              Ref: {error.digest}
            </p>
          )}
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: "#873C22",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "12px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
            <Link
              href="/"
              style={{
                backgroundColor: "#F4EDE2",
                color: "#1A110B",
                border: "1px solid #DFD0BA",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "12px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Return Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

