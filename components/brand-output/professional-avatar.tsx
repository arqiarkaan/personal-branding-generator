"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserIcon, LoaderIcon, CheckIcon, RefreshCwIcon } from "lucide-react";
import type { AvatarGenerationStatus } from "@/types/brand";

interface ProfessionalAvatarProps {
  imageUrl: string | null;
  status: AvatarGenerationStatus;
  onRetry?: () => void;
}

export function ProfessionalAvatar({ imageUrl, status, onRetry }: ProfessionalAvatarProps) {
  const isPending = status.status === "pending";
  const isCompleted = status.status === "completed";
  const isError = status.status === "error";

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-muted/50 to-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <UserIcon className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Professional Avatar</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">AI-generated professional portrait</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isPending && (
              <Badge variant="secondary" className="gap-1.5 py-1.5 px-3 text-sm">
                <LoaderIcon className="size-3.5 animate-spin" />
                Generating...
              </Badge>
            )}
            {isCompleted && (
              <Badge variant="default" className="gap-1.5 py-1.5 px-3 text-sm">
                <CheckIcon className="size-3.5" />
                Selesai
              </Badge>
            )}
            {isError && (
              <Badge variant="destructive" className="py-1.5 px-3 text-sm">Gagal</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex flex-col items-center gap-4">
          {isPending && (
            <div className="w-40 h-40 bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <LoaderIcon className="size-10 animate-spin mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Membuat avatar...</p>
              </div>
            </div>
          )}
          {isCompleted && imageUrl && (
            <div className="w-40 h-40 rounded-xl overflow-hidden shadow-lg">
              <img
                src={imageUrl}
                alt="Professional Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {isError && (
            <div className="w-40 h-40 bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-3">Gagal membuat avatar</p>
                {onRetry && (
                  <Button variant="outline" size="sm" onClick={onRetry} className="gap-1.5">
                    <RefreshCwIcon className="size-4" />
                    Coba Lagi
                  </Button>
                )}
              </div>
            </div>
          )}
          {status.status === "idle" && (
            <div className="w-40 h-40 bg-muted rounded-xl flex items-center justify-center">
              <UserIcon className="size-16 text-muted-foreground" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
