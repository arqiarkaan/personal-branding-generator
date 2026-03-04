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
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserIcon className="size-5" />
            <CardTitle className="text-lg">Professional Avatar</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {isPending && (
              <Badge variant="secondary" className="gap-1">
                <LoaderIcon className="size-3 animate-spin" />
                Generating...
              </Badge>
            )}
            {isCompleted && (
              <Badge variant="default" className="gap-1">
                <CheckIcon className="size-3" />
                Selesai
              </Badge>
            )}
            {isError && (
              <Badge variant="destructive">Gagal</Badge>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">AI-generated professional portrait</p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4">
          {isPending && (
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <LoaderIcon className="size-8 animate-spin mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Membuat avatar...</p>
              </div>
            </div>
          )}
          {isCompleted && imageUrl && (
            <div className="w-48 h-48 rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt="Professional Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {isError && (
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Gagal membuat avatar</p>
                {onRetry && (
                  <Button variant="outline" size="sm" onClick={onRetry}>
                    <RefreshCwIcon className="size-4 mr-1" />
                    Coba Lagi
                  </Button>
                )}
              </div>
            </div>
          )}
          {status.status === "idle" && (
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
              <UserIcon className="size-16 text-muted-foreground" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
