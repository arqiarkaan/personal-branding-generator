"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { TargetIcon } from "lucide-react";

interface GoalsSectionProps {
  careerGoals: string;
  targetIndustry: string;
  onCareerGoalsChange: (value: string) => void;
  onTargetIndustryChange: (value: string) => void;
}

const INDUSTRIES = [
  "Teknologi / IT",
  "Keuangan / Perbankan",
  "Konsultan",
  "E-commerce",
  "Startup",
  "Manufaktur",
  "Kesehatan",
  "Pendidikan",
  "Media & Komunikasi",
  "Pemerintahan",
  "BUMN",
  "Kreatif & Desain",
  "Retail",
  "Logistik",
  "Energi & Mining",
  "Lainnya",
];

export function GoalsSection({
  careerGoals,
  targetIndustry,
  onCareerGoalsChange,
  onTargetIndustryChange,
}: GoalsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <TargetIcon className="size-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">Tujuan Karir</CardTitle>
            <CardDescription className="text-sm">
              Visi dan arah karir yang ingin Anda tuju
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label htmlFor="careerGoals" className="text-base">Tujuan Karir</Label>
            <Textarea
              id="careerGoals"
              placeholder="Ceritakan tujuan karir jangka pendek dan panjang Anda. Contoh: Saya ingin menjadi data scientist di perusahaan teknologi dan berkontribusi dalam pengembangan produk berbasis AI."
              rows={3}
              value={careerGoals}
              onChange={(e) => onCareerGoalsChange(e.target.value)}
              className="text-base p-4"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Jelaskan posisi atau peran yang Anda idamkan
            </p>
          </Field>

          <Field>
            <Label htmlFor="targetIndustry" className="text-base">Industri Target</Label>
            <div className="relative">
              <Input
                id="targetIndustry"
                placeholder="Pilih atau ketik industri target"
                value={targetIndustry}
                onChange={(e) => onTargetIndustryChange(e.target.value)}
                list="industries"
                className="h-12 text-base"
              />
              <datalist id="industries">
                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry} />
                ))}
              </datalist>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Industri tempat Anda ingin berkarir
            </p>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
