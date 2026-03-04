"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { GraduationCapIcon, PlusIcon } from "lucide-react";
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
  const [universityInput, setUniversityInput] = React.useState("");
  const [majorInput, setMajorInput] = React.useState("");
  const [universityOpen, setUniversityOpen] = React.useState(false);
  const [majorOpen, setMajorOpen] = React.useState(false);

  // Check if input exists in the list (case insensitive)
  const universityExistsInList = React.useMemo(() => {
    if (!universityInput) return true;
    return INDONESIAN_UNIVERSITIES.some(
      (u) => u.toLowerCase() === universityInput.toLowerCase()
    );
  }, [universityInput]);

  const majorExistsInList = React.useMemo(() => {
    if (!majorInput) return true;
    return MAJORS.some((m) => m.toLowerCase() === majorInput.toLowerCase());
  }, [majorInput]);

  // Filter universities based on input
  const filteredUniversities = React.useMemo(() => {
    if (!universityInput) return [...INDONESIAN_UNIVERSITIES];
    return [...INDONESIAN_UNIVERSITIES].filter((u) =>
      u.toLowerCase().includes(universityInput.toLowerCase())
    );
  }, [universityInput]);

  // Filter majors based on input
  const filteredMajors = React.useMemo(() => {
    if (!majorInput) return [...MAJORS];
    return [...MAJORS].filter((m) =>
      m.toLowerCase().includes(majorInput.toLowerCase())
    );
  }, [majorInput]);

  // Show "Tambah" button when input doesn't match any existing item
  const showAddUniversity = universityInput && !universityExistsInList;
  const showAddMajor = majorInput && !majorExistsInList;

  const handleAddUniversity = () => {
    onUniversityChange(universityInput);
    setUniversityInput("");
    setUniversityOpen(false);
  };

  const handleAddMajor = () => {
    onMajorChange(majorInput);
    setMajorInput("");
    setMajorOpen(false);
  };

  const handleUniversitySelect = (value: string) => {
    onUniversityChange(value);
    setUniversityInput("");
    setUniversityOpen(false);
  };

  const handleMajorSelect = (value: string) => {
    onMajorChange(value);
    setMajorInput("");
    setMajorOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <GraduationCapIcon className="size-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">Latar Belakang Akademik</CardTitle>
            <CardDescription className="text-sm">
              Informasi pendidikan Anda untuk membangun profil profesional
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label htmlFor="university" className="text-base">Universitas</Label>
            <Combobox
              items={filteredUniversities}
              open={universityOpen}
              onOpenChange={setUniversityOpen}
            >
              <ComboboxInput
                id="university"
                placeholder="Pilih atau ketik nama universitas"
                value={universityOpen ? universityInput : university}
                onChange={(e) => {
                  setUniversityInput(e.target.value);
                  if (!universityOpen) setUniversityOpen(true);
                }}
                onFocus={() => setUniversityOpen(true)}
                className="h-12 text-base"
              />
              <ComboboxContent>
                {showAddUniversity ? (
                  <div className="p-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 h-10 text-base"
                      onClick={handleAddUniversity}
                    >
                      <PlusIcon className="size-4" />
                      Tambah "{universityInput}"
                    </Button>
                  </div>
                ) : filteredUniversities.length > 0 ? (
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem
                        key={item}
                        value={item}
                        className="py-3 text-base"
                        onClick={() => handleUniversitySelect(item)}
                      >
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                ) : (
                  <ComboboxEmpty>Universitas tidak ditemukan</ComboboxEmpty>
                )}
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <Label htmlFor="major" className="text-base">Jurusan / Program Studi</Label>
            <Combobox
              items={filteredMajors}
              open={majorOpen}
              onOpenChange={setMajorOpen}
            >
              <ComboboxInput
                id="major"
                placeholder="Pilih atau ketik jurusan"
                value={majorOpen ? majorInput : major}
                onChange={(e) => {
                  setMajorInput(e.target.value);
                  if (!majorOpen) setMajorOpen(true);
                }}
                onFocus={() => setMajorOpen(true)}
                className="h-12 text-base"
              />
              <ComboboxContent>
                {showAddMajor ? (
                  <div className="p-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 h-10 text-base"
                      onClick={handleAddMajor}
                    >
                      <PlusIcon className="size-4" />
                      Tambah "{majorInput}"
                    </Button>
                  </div>
                ) : filteredMajors.length > 0 ? (
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem
                        key={item}
                        value={item}
                        className="py-3 text-base"
                        onClick={() => handleMajorSelect(item)}
                      >
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                ) : (
                  <ComboboxEmpty>Jurusan tidak ditemukan</ComboboxEmpty>
                )}
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <Label htmlFor="degree" className="text-base">Jenjang Pendidikan</Label>
            <Select
              value={degreeLevel}
              onValueChange={(value) => onDegreeLevelChange(value as DegreeLevel)}
            >
              <SelectTrigger id="degree" className="h-12 text-base">
                <SelectValue placeholder="Pilih jenjang" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="D3" className="py-3 text-base">D3 (Diploma)</SelectItem>
                  <SelectItem value="D4" className="py-3 text-base">D4 (Sarjana Terapan)</SelectItem>
                  <SelectItem value="S1" className="py-3 text-base">S1 (Sarjana)</SelectItem>
                  <SelectItem value="S2" className="py-3 text-base">S2 (Magister)</SelectItem>
                  <SelectItem value="S3" className="py-3 text-base">S3 (Doktor)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
