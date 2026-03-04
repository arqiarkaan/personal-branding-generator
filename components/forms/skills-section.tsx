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
  ).slice(0, 5);

  const filteredSoftSkills = SOFT_SKILLS.filter(
    (s) =>
      s.toLowerCase().includes(softInput.toLowerCase()) &&
      !softSkills.includes(s)
  ).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <WrenchIcon className="size-5" />
          <CardTitle>Keahlian</CardTitle>
        </div>
        <CardDescription>
          Keahlian teknis dan soft skills yang Anda miliki
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {/* Technical Skills */}
          <Field>
            <Label>Keahlian Teknis</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Python, React, Data Analysis"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
              />
              <Button variant="outline" size="icon" onClick={addTechnicalSkill}>
                <PlusIcon className="size-4" />
              </Button>
            </div>
            {filteredTechSkills.length > 0 && techInput && (
              <div className="flex flex-wrap gap-1 mt-2">
                {filteredTechSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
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
                <Badge key={skill} variant="default" className="gap-1">
                  {skill}
                  <button
                    onClick={() => removeTechnicalSkill(skill)}
                    className="ml-1 hover:text-destructive"
                  >
                    <XIcon className="size-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </Field>

          {/* Soft Skills */}
          <Field>
            <Label>Soft Skills</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Komunikasi, Kepemimpinan"
                value={softInput}
                onChange={(e) => setSoftInput(e.target.value)}
                onKeyDown={handleSoftKeyDown}
              />
              <Button variant="outline" size="icon" onClick={addSoftSkill}>
                <PlusIcon className="size-4" />
              </Button>
            </div>
            {filteredSoftSkills.length > 0 && softInput && (
              <div className="flex flex-wrap gap-1 mt-2">
                {filteredSoftSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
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
                <Badge key={skill} variant="default" className="gap-1">
                  {skill}
                  <button
                    onClick={() => removeSoftSkill(skill)}
                    className="ml-1 hover:text-destructive"
                  >
                    <XIcon className="size-3" />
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
