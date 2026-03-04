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
  ).slice(0, 5);

  const filteredValues = VALUES.filter(
    (s) =>
      s.toLowerCase().includes(valueInput.toLowerCase()) &&
      !values.includes(s)
  ).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <HeartIcon className="size-5" />
          <CardTitle>Minat & Nilai</CardTitle>
        </div>
        <CardDescription>
          Hal-hal yang Anda minati dan nilai-nilai yang Anda pegang
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {/* Interests */}
          <Field>
            <Label>Minat / Ketertarikan</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Teknologi, Startup, Design"
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={handleInterestKeyDown}
              />
              <Button variant="outline" size="icon" onClick={addInterest}>
                <PlusIcon className="size-4" />
              </Button>
            </div>
            {filteredInterests.length > 0 && interestInput && (
              <div className="flex flex-wrap gap-1 mt-2">
                {filteredInterests.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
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
                <Badge key={item} variant="default" className="gap-1">
                  {item}
                  <button
                    onClick={() => removeInterest(item)}
                    className="ml-1 hover:text-destructive"
                  >
                    <XIcon className="size-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </Field>

          {/* Values */}
          <Field>
            <Label>Nilai-nilai yang Dipegang</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: Integritas, Inovasi, Kolaborasi"
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                onKeyDown={handleValueKeyDown}
              />
              <Button variant="outline" size="icon" onClick={addValue}>
                <PlusIcon className="size-4" />
              </Button>
            </div>
            {filteredValues.length > 0 && valueInput && (
              <div className="flex flex-wrap gap-1 mt-2">
                {filteredValues.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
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
                <Badge key={item} variant="default" className="gap-1">
                  {item}
                  <button
                    onClick={() => removeValue(item)}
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
