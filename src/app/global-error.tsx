"use client";

import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

/** Replaces the whole page when even the root layout fails, so it uses little. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Something went wrong | PixelMart</title>
        <ThemeScript />
      </head>
      <body className="grid min-h-dvh place-items-center bg-background p-6 text-center text-foreground">
        <main role="alert">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-balance">
            Something went wrong
          </h1>
          <p className="mt-2 text-muted">
            This is usually temporary. Please try again.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={retry}
              className="h-11 rounded-xl bg-accent px-5 font-semibold text-accent-foreground"
            >
              Try again
            </button>
            {/* A full page load, as the app itself may be broken. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="grid h-11 place-items-center rounded-xl border border-border px-5 font-semibold"
            >
              Go home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
