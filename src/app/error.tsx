"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 px-6 text-center">
      <span className="rounded-full border border-border/70 bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
        Something went wrong
      </span>
      <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
        An unexpected error occurred
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Sorry about that. You can try again — if the problem persists, please
        reach out.
      </p>
      <Button onClick={reset} size="lg" className="h-11 px-5">
        <RotateCcw className="size-4" />
        Try again
      </Button>
    </div>
  );
}
