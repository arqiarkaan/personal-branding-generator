"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuoteIcon, CopyIcon, CheckIcon, LoaderIcon } from "lucide-react";
import type { GenerationStatus } from "@/types/brand";
import { parseMarkdown } from "@/lib/utils/markdown";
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
    <Card className="overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-muted/50 to-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <QuoteIcon className="size-5 text-primary" />
            </div>
            <CardTitle className="text-lg">Brand Tagline</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {status === "loading" || status === "streaming" ? (
              <Badge variant="secondary" className="gap-1.5 py-1.5 px-3 text-sm">
                <LoaderIcon className="size-3.5 animate-spin" />
                Generating...
              </Badge>
            ) : status === "completed" ? (
              <Badge variant="default" className="gap-1.5 py-1.5 px-3 text-sm">
                <CheckIcon className="size-3.5" />
                Selesai
              </Badge>
            ) : status === "error" ? (
              <Badge variant="destructive" className="py-1.5 px-3 text-sm">Gagal</Badge>
            ) : null}
            {status === "completed" && (
              <Button variant="ghost" size="icon" onClick={handleCopy} className="h-9 w-9">
                {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {status === "loading" ? (
          <div className="h-7 bg-muted animate-pulse rounded w-2/3" />
        ) : (
          <p className="text-xl font-semibold tracking-tight">
            {parseMarkdown(content)}
            {status === "streaming" && (
              <span className="inline-block w-1.5 h-6 bg-primary animate-pulse ml-0.5" />
            )}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
