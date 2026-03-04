"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WrenchIcon, XIcon, PlusIcon } from "lucide-react";
import { TECHNICAL_SKILLS, SOFT_SKILLS } from "@/lib/constants/skills";

interface SkillsSectionProps {
  technicalSkills: string[];
  softSkills: string[];
  onTechnicalSkillsChange: (skills: string[]) => void;
  onSoftSkillsChange: (skills: string[]) => void;
}

export function SkillsSection({
  technicalSkills,
  softSkills,
  onTechnicalSkillsChange,
  onSoftSkillsChange,
}: SkillsSectionProps) {
  const [techInput, setTechInput] = React.useState("");
  const [softInput, setSoftInput] = React.useState("");

  const addTechnicalSkill = () => {
    const skill = techInput.trim();
    if (skill && !technicalSkills.includes(skill)) {
      onTechnicalSkillsChange([...technicalSkills, skill]);
      setTechInput("");
    }
  };

  const removeTechnicalSkill = (skill: string) => {
    onTechnicalSkillsChange(technicalSkills.filter((s) => s !== skill));
  };

  const addSoftSkill = () => {
    const skill = softInput.trim();
    if (skill && !softSkills.includes(skill)) {
      onSoftSkillsChange([...softSkills, skill]);
      setSoftInput("");
    }
  };

  const removeSoftSkill = (skill: string) => {
    onSoftSkillsChange(softSkills.filter((s) => s !== skill));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTechnicalSkill();
    }
  };

  const handleSoftKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSoftSkill();
    }
  };

  const filteredTechSkills = TECHNICAL_SKILLS.filter(
    (s) =>
      s.toLowerCase().includes(techInput.toLowerCase()) &&
      !technicalSkills.includes(s)
  ).slice(0, 6);

  const filteredSoftSkills = SOFT_SKILLS.filter(
    (s) =>
      s.toLowerCase().includes(softInput.toLowerCase()) &&
      !softSkills.includes(s)
  ).slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <WrenchIcon className="size-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">Keahlian</CardTitle>
            <CardDescription className="text-sm">
              Keahlian teknis dan soft skills yang Anda miliki
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {/* Technical Skills */}
          <Field>
            <Label className="text-base">Keahlian Teknis</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Python, React, Data Analysis"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
                className="h-12 text-base"
              />
              <Button variant="outline" size="icon" onClick={addTechnicalSkill} className="h-12 w-12 shrink-0">
                <PlusIcon className="size-5" />
              </Button>
            </div>
            {filteredTechSkills.length > 0 && techInput && (
              <div className="flex flex-wrap gap-2 mt-3">
                {filteredTechSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-sm py-1.5 px-3 transition-colors"
                    onClick={() => {
                      onTechnicalSkillsChange([...technicalSkills, skill]);
                      setTechInput("");
                    }}
                  >
                    + {skill}
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              {technicalSkills.map((skill) => (
                <Badge key={skill} variant="default" className="gap-1 text-sm py-1.5 px-3">
                  {skill}
                  <button
                    onClick={() => removeTechnicalSkill(skill)}
                    className="ml-1 hover:text-destructive transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </Badge>
              ))}
            </div>
          </Field>

          {/* Soft Skills */}
          <Field>
            <Label className="text-base">Soft Skills</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Komunikasi, Kepemimpinan"
                value={softInput}
                onChange={(e) => setSoftInput(e.target.value)}
                onKeyDown={handleSoftKeyDown}
                className="h-12 text-base"
              />
              <Button variant="outline" size="icon" onClick={addSoftSkill} className="h-12 w-12 shrink-0">
                <PlusIcon className="size-5" />
              </Button>
            </div>
            {filteredSoftSkills.length > 0 && softInput && (
              <div className="flex flex-wrap gap-2 mt-3">
                {filteredSoftSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-sm py-1.5 px-3 transition-colors"
                    onClick={() => {
                      onSoftSkillsChange([...softSkills, skill]);
                      setSoftInput("");
                    }}
                  >
                    + {skill}
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              {softSkills.map((skill) => (
                <Badge key={skill} variant="default" className="gap-1 text-sm py-1.5 px-3">
                  {skill}
                  <button
                    onClick={() => removeSoftSkill(skill)}
                    className="ml-1 hover:text-destructive transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </Badge>
              ))}
            </div>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
