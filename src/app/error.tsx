"use client";

import { useEffect } from "react";

import { Button } from "@/shared/ui/button";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <main className="container-x flex min-h-screen flex-col items-start justify-center gap-6 py-20">
          <p className="editorial-kicker">System Noise</p>
          <h1 className="editorial-title max-w-xl">This Drop Did Not Load.</h1>
          <p className="max-w-md text-muted-foreground">
            Something broke in the feed. Reload the section and keep moving.
          </p>
          <Button onClick={reset}>Try Again</Button>
        </main>
      </body>
    </html>
  );
}