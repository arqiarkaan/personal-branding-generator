"use client";

import { GraduationCapIcon, SparklesIcon } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-gradient-to-r from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center gap-4">
          <div className="relative p-3 bg-gradient-to-br from-primary to-primary/80 rounded-xl shadow-lg">
            <GraduationCapIcon className="size-8 text-primary-foreground" />
            <div className="absolute -top-1 -right-1 p-1 bg-secondary rounded-full">
              <SparklesIcon className="size-3 text-primary" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              Personal Brand Architect
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Bangun personal brand profesional dengan AI
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
