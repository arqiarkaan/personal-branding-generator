"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  UserIcon,
  LoaderIcon,
  CheckIcon,
  DownloadIcon,
  RefreshCwIcon,
  ClockIcon,
} from "lucide-react";
import type { AvatarStatus } from "@/types/brand";
import * as React from "react";

interface CreativeAvatarProps {
  imageUrl: string | null;
  status: AvatarStatus;
  onRetry?: () => void;
}

export function CreativeAvatar({ imageUrl, status, onRetry }: CreativeAvatarProps) {
  const handleDownload = async () => {
    if (!imageUrl) return;
    
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "personal-brand-avatar.png";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Failed to download avatar:", error);
    }
  };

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
              <p className="text-xs text-muted-foreground mt-0.5">Creative portrait with background</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {status.status === "waiting" && (
              <Badge variant="outline" className="gap-1.5 py-1.5 px-3 text-sm border-primary/30">
                <ClockIcon className="size-3.5" />
                Menunggu...
              </Badge>
            )}
            {status.status === "pending" && (
              <Badge variant="secondary" className="gap-1.5 py-1.5 px-3 text-sm">
                <LoaderIcon className="size-3.5 animate-spin" />
                Generating...
              </Badge>
            )}
            {status.status === "completed" && (
              <Badge variant="default" className="gap-1.5 py-1.5 px-3 text-sm">
                <CheckIcon className="size-3.5" />
                Selesai
              </Badge>
            )}
            {status.status === "error" && (
              <Badge variant="destructive" className="py-1.5 px-3 text-sm">Gagal</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex flex-col items-center gap-4">
          {status.status === "waiting" && (
            <div className="w-full aspect-square max-w-sm bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center px-6">
                <ClockIcon className="size-12 mx-auto mb-3 text-muted-foreground/50" />
                <p className="text-base text-muted-foreground">Menunggu teks selesai...</p>
                <p className="text-sm text-muted-foreground/70 mt-1">Avatar akan dibuat setelah semua konten siap</p>
              </div>
            </div>
          )}
          
          {status.status === "pending" && (
            <div className="w-full aspect-square max-w-sm bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <LoaderIcon className="size-12 animate-spin mx-auto mb-3 text-muted-foreground" />
                <p className="text-base text-muted-foreground">Membuat avatar kreatif...</p>
                <p className="text-sm text-muted-foreground/70 mt-1">Proses ini memerlukan beberapa saat</p>
              </div>
            </div>
          )}
          
          {status.status === "completed" && imageUrl && (
            <>
              <div className="w-full max-w-sm rounded-xl overflow-hidden shadow-lg border">
                <img
                  src={imageUrl}
                  alt="Professional Avatar"
                  className="w-full h-auto"
                />
              </div>
              <Button
                variant="outline"
                size="lg"
                className="w-full max-w-sm gap-2"
                onClick={handleDownload}
              >
                <DownloadIcon className="size-5" />
                Download Avatar
              </Button>
            </>
          )}
          
          {status.status === "error" && (
            <div className="w-full aspect-square max-w-sm bg-muted rounded-xl flex items-center justify-center">
              <div className="text-center">
                <p className="text-base text-muted-foreground mb-4">Gagal membuat avatar</p>
                {onRetry && (
                  <Button variant="outline" onClick={onRetry} className="gap-2">
                    <RefreshCwIcon className="size-4" />
                    Coba Lagi
                  </Button>
                )}
              </div>
            </div>
          )}
          
          {status.status === "idle" && (
            <div className="w-full aspect-square max-w-sm bg-muted rounded-xl flex items-center justify-center">
              <UserIcon className="size-16 text-muted-foreground/30" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
