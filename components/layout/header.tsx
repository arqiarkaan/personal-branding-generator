"use client";

import { SparklesIcon } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <SparklesIcon className="size-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Personal Brand Architect
            </h1>
            <p className="text-sm text-muted-foreground">
              Bangun personal brand profesional dengan AI
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
