"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { GraduationCapIcon } from "lucide-react";
import { INDONESIAN_UNIVERSITIES } from "@/lib/constants/universities";
import { MAJORS } from "@/lib/constants/majors";
import type { DegreeLevel } from "@/types/brand";

interface AcademicSectionProps {
  university: string;
  major: string;
  degreeLevel: DegreeLevel | "";
  onUniversityChange: (value: string) => void;
  onMajorChange: (value: string) => void;
  onDegreeLevelChange: (value: DegreeLevel) => void;
}

export function AcademicSection({
  university,
  major,
  degreeLevel,
  onUniversityChange,
  onMajorChange,
  onDegreeLevelChange,
}: AcademicSectionProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <GraduationCapIcon className="size-5" />
          <CardTitle>Latar Belakang Akademik</CardTitle>
        </div>
        <CardDescription>
          Informasi pendidikan Anda untuk membangun profil profesional
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label htmlFor="university">Universitas</Label>
            <Combobox items={[...INDONESIAN_UNIVERSITIES]}>
              <ComboboxInput
                id="university"
                placeholder="Pilih atau ketik nama universitas"
                value={university}
                onChange={(e) => onUniversityChange(e.target.value)}
              />
              <ComboboxContent>
                <ComboboxEmpty>Universitas tidak ditemukan</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <Label htmlFor="major">Jurusan / Program Studi</Label>
            <Combobox items={[...MAJORS]}>
              <ComboboxInput
                id="major"
                placeholder="Pilih atau ketik jurusan"
                value={major}
                onChange={(e) => onMajorChange(e.target.value)}
              />
              <ComboboxContent>
                <ComboboxEmpty>Jurusan tidak ditemukan</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <Label htmlFor="degree">Jenjang Pendidikan</Label>
            <Select
              value={degreeLevel}
              onValueChange={(value) => onDegreeLevelChange(value as DegreeLevel)}
            >
              <SelectTrigger id="degree">
                <SelectValue placeholder="Pilih jenjang" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="D3">D3 (Diploma)</SelectItem>
                  <SelectItem value="S1">S1 (Sarjana)</SelectItem>
                  <SelectItem value="S2">S2 (Magister)</SelectItem>
                  <SelectItem value="S3">S3 (Doktor)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
