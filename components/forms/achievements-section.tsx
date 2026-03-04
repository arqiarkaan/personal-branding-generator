"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TrophyIcon } from "lucide-react";

interface AchievementsSectionProps {
  achievements: string[];
  certifications: string[];
  onAchievementsChange: (achievements: string[]) => void;
  onCertificationsChange: (certifications: string[]) => void;
}

export function AchievementsSection({
  achievements,
  certifications,
  onAchievementsChange,
  onCertificationsChange,
}: AchievementsSectionProps) {
  const handleAchievementsChange = (value: string) => {
    const lines = value.split("\n").filter((line) => line.trim());
    onAchievementsChange(lines);
  };

  const handleCertificationsChange = (value: string) => {
    const lines = value.split("\n").filter((line) => line.trim());
    onCertificationsChange(lines);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrophyIcon className="size-5" />
          <CardTitle>Pencapaian & Sertifikasi</CardTitle>
        </div>
        <CardDescription>
          Prestasi dan sertifikasi yang memperkuat profil profesional Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label htmlFor="achievements">Pencapaian / Prestasi</Label>
            <Textarea
              id="achievements"
              placeholder="Masukkan satu pencapaian per baris. Contoh:&#10;- Juara 1 Hackathon Nasional 2024&#10;- Ketua Organisasi Mahasiswa&#10;- IPK 3.8/4.0"
              rows={4}
              value={achievements.join("\n")}
              onChange={(e) => handleAchievementsChange(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Tulis pencapaian yang relevan dengan karir yang Anda tuju
            </p>
          </Field>

          <Field>
            <Label htmlFor="certifications">Sertifikasi</Label>
            <Textarea
              id="certifications"
              placeholder="Masukkan satu sertifikasi per baris. Contoh:&#10;- AWS Cloud Practitioner&#10;- Google Data Analytics Certificate&#10;- TOEFL Score 600"
              rows={3}
              value={certifications.join("\n")}
              onChange={(e) => handleCertificationsChange(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Sertifikasi profesional, kursus online, atau kualifikasi relevan lainnya
            </p>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
