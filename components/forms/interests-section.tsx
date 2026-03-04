"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeartIcon, XIcon, PlusIcon } from "lucide-react";
import { INTERESTS, VALUES } from "@/lib/constants/skills";

interface InterestsSectionProps {
  interests: string[];
  values: string[];
  onInterestsChange: (interests: string[]) => void;
  onValuesChange: (values: string[]) => void;
}

export function InterestsSection({
  interests,
  values,
  onInterestsChange,
  onValuesChange,
}: InterestsSectionProps) {
  const [interestInput, setInterestInput] = React.useState("");
  const [valueInput, setValueInput] = React.useState("");

  const addInterest = () => {
    const item = interestInput.trim();
    if (item && !interests.includes(item)) {
      onInterestsChange([...interests, item]);
      setInterestInput("");
    }
  };

  const removeInterest = (item: string) => {
    onInterestsChange(interests.filter((i) => i !== item));
  };

  const addValue = () => {
    const item = valueInput.trim();
    if (item && !values.includes(item)) {
      onValuesChange([...values, item]);
      setValueInput("");
    }
  };

  const removeValue = (item: string) => {
    onValuesChange(values.filter((v) => v !== item));
  };

  const handleInterestKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addInterest();
    }
  };

  const handleValueKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addValue();
    }
  };

  const filteredInterests = INTERESTS.filter(
    (s) =>
      s.toLowerCase().includes(interestInput.toLowerCase()) &&
      !interests.includes(s)
  ).slice(0, 6);

  const filteredValues = VALUES.filter(
    (s) =>
      s.toLowerCase().includes(valueInput.toLowerCase()) &&
      !values.includes(s)
  ).slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <HeartIcon className="size-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">Minat & Nilai</CardTitle>
            <CardDescription className="text-sm">
              Hal-hal yang Anda minati dan nilai-nilai yang Anda pegang
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {/* Interests */}
          <Field>
            <Label className="text-base">Minat / Ketertarikan</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Teknologi, Startup, Design"
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={handleInterestKeyDown}
                className="h-12 text-base"
              />
              <Button variant="outline" size="icon" onClick={addInterest} className="h-12 w-12 shrink-0">
                <PlusIcon className="size-5" />
              </Button>
            </div>
            {filteredInterests.length > 0 && interestInput && (
              <div className="flex flex-wrap gap-2 mt-3">
                {filteredInterests.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-sm py-1.5 px-3 transition-colors"
                    onClick={() => {
                      onInterestsChange([...interests, item]);
                      setInterestInput("");
                    }}
                  >
                    + {item}
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              {interests.map((item) => (
                <Badge key={item} variant="default" className="gap-1 text-sm py-1.5 px-3">
                  {item}
                  <button
                    onClick={() => removeInterest(item)}
                    className="ml-1 hover:text-destructive transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </Badge>
              ))}
            </div>
          </Field>

          {/* Values */}
          <Field>
            <Label className="text-base">Nilai-nilai yang Dipegang</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Integritas, Inovasi, Kolaborasi"
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                onKeyDown={handleValueKeyDown}
                className="h-12 text-base"
              />
              <Button variant="outline" size="icon" onClick={addValue} className="h-12 w-12 shrink-0">
                <PlusIcon className="size-5" />
              </Button>
            </div>
            {filteredValues.length > 0 && valueInput && (
              <div className="flex flex-wrap gap-2 mt-3">
                {filteredValues.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-sm py-1.5 px-3 transition-colors"
                    onClick={() => {
                      onValuesChange([...values, item]);
                      setValueInput("");
                    }}
                  >
                    + {item}
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              {values.map((item) => (
                <Badge key={item} variant="default" className="gap-1 text-sm py-1.5 px-3">
                  {item}
                  <button
                    onClick={() => removeValue(item)}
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
