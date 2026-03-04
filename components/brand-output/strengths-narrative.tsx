"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ZapIcon, CopyIcon, CheckIcon, LoaderIcon } from "lucide-react";
import type { GenerationStatus } from "@/types/brand";
import * as React from "react";

interface StrengthsNarrativeProps {
  content: string;
  status: GenerationStatus;
}

export function StrengthsNarrative({ content, status }: StrengthsNarrativeProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ZapIcon className="size-5" />
            <CardTitle className="text-lg">Core Strengths</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {status === "loading" || status === "streaming" ? (
              <Badge variant="secondary" className="gap-1">
                <LoaderIcon className="size-3 animate-spin" />
                Generating...
              </Badge>
            ) : status === "completed" ? (
              <Badge variant="default" className="gap-1">
                <CheckIcon className="size-3" />
                Selesai
              </Badge>
            ) : status === "error" ? (
              <Badge variant="destructive">Gagal</Badge>
            ) : null}
            {status === "completed" && (
              <Button variant="ghost" size="icon" onClick={handleCopy}>
                {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {status === "loading" ? (
          <div className="space-y-3">
            <div className="h-4 bg-muted animate-pulse rounded" />
            <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
            <div className="h-4 bg-muted animate-pulse rounded w-4/5" />
            <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
          </div>
        ) : (
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {content}
            {status === "streaming" && (
              <span className="inline-block w-1 h-4 bg-primary animate-pulse ml-0.5" />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
