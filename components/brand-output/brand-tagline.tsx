"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuoteIcon, CopyIcon, CheckIcon, LoaderIcon } from "lucide-react";
import type { GenerationStatus } from "@/types/brand";
import * as React from "react";

interface BrandTaglineProps {
  content: string;
  status: GenerationStatus;
}

export function BrandTagline({ content, status }: BrandTaglineProps) {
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
            <QuoteIcon className="size-5" />
            <CardTitle className="text-lg">Brand Tagline</CardTitle>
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
          <div className="h-6 bg-muted animate-pulse rounded w-2/3" />
        ) : (
          <p className="text-lg font-semibold tracking-tight">
            {content}
            {status === "streaming" && (
              <span className="inline-block w-1 h-5 bg-primary animate-pulse ml-0.5" />
            )}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
