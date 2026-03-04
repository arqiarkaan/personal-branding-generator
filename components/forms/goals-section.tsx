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
        <div className="flex items-center gap-2">
          <TargetIcon className="size-5" />
          <CardTitle>Tujuan Karir</CardTitle>
        </div>
        <CardDescription>
          Visi dan arah karir yang ingin Anda tuju
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label htmlFor="careerGoals">Tujuan Karir</Label>
            <Textarea
              id="careerGoals"
              placeholder="Ceritakan tujuan karir jangka pendek dan panjang Anda. Contoh: Saya ingin menjadi data scientist di perusahaan teknologi dan berkontribusi dalam pengembangan produk berbasis AI."
              rows={3}
              value={careerGoals}
              onChange={(e) => onCareerGoalsChange(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Jelaskan posisi atau peran yang Anda idamkan
            </p>
          </Field>

          <Field>
            <Label htmlFor="targetIndustry">Industri Target</Label>
            <div className="relative">
              <Input
                id="targetIndustry"
                placeholder="Pilih atau ketik industri target"
                value={targetIndustry}
                onChange={(e) => onTargetIndustryChange(e.target.value)}
                list="industries"
              />
              <datalist id="industries">
                {INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry} />
                ))}
              </datalist>
            </div>
            <p className="text-xs text-muted-foreground">
              Industri tempat Anda ingin berkarir
            </p>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
